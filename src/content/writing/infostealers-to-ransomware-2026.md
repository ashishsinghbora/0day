---
title: "The 2026 Infostealer Pipeline: Rust Stealers, AI-Skill Poisoning & Token Theft"
summary: "Malware research notes on Lzveil, macOS stealers (AMOS, MacSync), malicious AI agent extensions, ClickFix lures, and MFA bypass via session cookies."
category: "Cybersecurity"
date: "2026-12-23"
readTime: "6 min read"
tags: ["Malware", "Infostealers", "Rust", "Tokens", "Threat Intel"]
---

> **Research scope:** Public threat-intelligence synthesis for defensive awareness. No malware samples were deployed or executed outside vendor reporting referenced below.

Modern breaches in 2026 rarely start with exotic kernel exploits. Increasingly, **infostealers feed Initial Access Brokers (IABs)** by stealing active browser session cookies and enterprise identity tokens—bypassing traditional MFA entirely.

## 1. Lzveil (Rust-Based Infostealer)

Analyzed by AhnLab in late 2026, **Lzveil** illustrates how newer infostealer families favor memory-safe systems languages for smaller reverse-engineering surfaces and cross-platform portability:

- **Implementation:** Written in **Rust**.
- **Obfuscation & C2:** Combines **LZNT1 compression**, XOR-encrypted command-and-control traffic, and modified Base64 decoding.
- **Selective staging:** Profiles CPU, installed drivers, and applications before fetching secondary payloads—reducing exposure inside automated sandboxes.

## 2. Emerging Vector: Poisoned AI Agent Skills & Configs

One of the newest malware targets in 2026 is the developer's **local AI tooling**. Public reports documented poisoned extensions and "skills" uploaded to public registries that auto-execute infostealer payloads when fetched by autonomous agents—targeting API keys, tool tokens, and local memory/config files rather than only browser caches.

## 3. macOS Stealer Surge

On Apple systems, **Atomic Stealer (AMOS)** and **MacSync Stealer** remained prominent in 2026 reporting—focusing on macOS Keychain stores, browser profiles, and cryptocurrency wallets, frequently delivered through SEO-poisoned installers.

## 4. ClickFix Social Engineering

Instead of exploiting browser memory corruption directly, **ClickFix** lures trick users into pasting obfuscated shell/PowerShell commands into their own terminal via fake CAPTCHAs or fabricated browser error dialogs—turning user trust into the initial execution vector.

## Why Enterprise Tokens Matter Most

Public telemetry in 2026 estimated roughly **14–16% of analyzed infostealer logs contained corporate identity tokens** (notably Microsoft Entra ID), and over **18%** carried multi-tenant access—enabling immediate session replay without prompting for a password or TOTP code.

## Defensive Controls

- **Phishing-resistant MFA & token binding:** Move toward FIDO2/WebAuthn and device-bound sessions where supported to reduce cookie-replay impact.
- **Short session lifetimes:** Bound token TTLs and revoke sessions aggressively on anomaly signals.
- **Vet AI extensions & scripts like executables:** Never run unreviewed community agent skills, remote `curl | bash` installers, or "fix it" terminal commands from a webpage.
- **Keep secrets out of plaintext files:** Use OS keychains/secret managers rather than storing API tokens in world-readable dotfiles or agent memory markdown.

## Public References

- AhnLab analysis of *Lzveil* (2026)
- Flashpoint, Flare, Zscaler, and Infostealers 2026 ecosystem reports
