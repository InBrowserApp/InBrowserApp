## What is an SSH key pair?

An SSH key pair is a public key and private key used to authenticate to servers, Git hosts, deployment systems, and other SSH-based services. The public key can be shared. The private key must stay secret.

This generator creates OpenSSH-formatted Ed25519, RSA, ECDSA, and ML-DSA-44 + Ed25519 keys entirely in your browser. It also shows the SHA-256 fingerprint, which is the compact value OpenSSH commonly displays when you verify a key.

## When to use this tool

- Create a development key for a test server, Git remote, container, or temporary lab environment.
- Generate an Ed25519 key when you need a modern, compact default for new SSH access.
- Generate an RSA key when an older service does not support Ed25519.
- Copy a public key into `authorized_keys` while keeping the private key on your device.

## How to choose an algorithm

Ed25519 is the best default for most new SSH keys because it is small, fast, and widely supported by current OpenSSH versions. RSA is useful for compatibility with older appliances, legacy Git servers, or policy requirements that still expect RSA keys.

For RSA, 4096 bits is a conservative default. Smaller 2048-bit keys are faster and still common, but many teams now prefer 3072 or 4096 bits for new long-lived keys.

ECDSA offers P-256, P-384, and P-521. Choose the curve supported by your target system.

ML-DSA-44 + Ed25519 is a hybrid post-quantum signature algorithm for SSH authentication. The generated `ssh-mldsa44-ed25519` key uses the format enabled by default in [OpenSSH 10.6](https://www.openssh.org/txt/release-10.6). Check that your client and server support this format. The client and server negotiate post-quantum key exchange, such as `mlkem768x25519-sha256`, independently of your login key.

For FIDO2 keys, connect your security key and run `ssh-keygen -t ed25519-sk` locally. If your authenticator requires ECDSA, use `ssh-keygen -t ecdsa-sk`. The authenticator is needed to sign in.

## What to keep in mind

- Private key encryption is on by default. Use a long, unique passphrase for a personal key. You can turn off encryption for automation or temporary use.
- Store the private key with restrictive permissions, such as `chmod 600 <key-file>`.
- Do not paste private keys into tickets, chat, logs, or unknown web pages.
- Rotate keys when a laptop, CI secret, or backup containing the private key might be exposed.
