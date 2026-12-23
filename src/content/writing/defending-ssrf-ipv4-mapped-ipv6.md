---
title: "SSRF Edge Cases and Avoiding shell=True in Python Tools"
summary: "Notes from two real fixes: handling IPv4-mapped IPv6 addresses in MailRadar's SSRF guard and replacing shell=True in Void's Telegram handler."
category: "Cybersecurity"
date: "2026-12-23"
readTime: "4 min read"
repoUrl: "https://github.com/ashishsinghbora/MailRadar/pull/1"
tags: ["Python", "SSRF", "IPv6", "Subprocess", "AppSec"]
---

Security controls often fail not because the check is missing, but because of subtle input representations or a single bypassed code path.

## 1. Checking IPv4-mapped IPv6 addresses in SSRF guards

In [MailRadar](https://github.com/ashishsinghbora/MailRadar) (`backend/core/ssrf.py`), `is_ip_forbidden()` blocked standard IPv4 loopback (`127.0.0.1`), RFC 1918 ranges, cloud metadata (`169.254.169.254`), and RFC 6052 NAT64 (`64:ff9b::/96`).

Two issues stood out during review:

1. An undefined type alias (`UnionNetwork`) crashed module import with `NameError`—meaning the backend test suite could not even collect tests.
2. IPv4-mapped IPv6 addresses such as `::ffff:127.0.0.1` or `::ffff:169.254.169.254` should explicitly unwrap to their embedded IPv4 address and reuse the same checks:

```python
if ip.version == 6 and ip.ipv4_mapped is not None:
    return is_ip_forbidden(str(ip.ipv4_mapped))
```

Unwrapping `ip.ipv4_mapped` guarantees identical policy enforcement across IPv4 and dual-stack representations.

## 2. Eliminating the last shell=True call

In [Void](https://github.com/ashishsinghbora/Void), `core/command_executor.py` enforced strict argument vectors without invoking a shell—yet `telegram/handlers/shell_handlers.py` still passed raw Telegram text directly to `subprocess.run(cmd, shell=True, ...)`.

Switching to `shlex.split(cmd)`, validating the resulting vector with `InputSanitizer.validate_arg_vector()`, passing `shell=False`, and escaping triple backticks in output removes shell interpolation and prevents Telegram code-fence breakout.

> Note: Removing `shell=True` stops shell metacharacter injection, not authorized misuse of powerful commands. Role-based access, confirmation prompts for destructive operations, and log redaction remain open hardening work in Void.
