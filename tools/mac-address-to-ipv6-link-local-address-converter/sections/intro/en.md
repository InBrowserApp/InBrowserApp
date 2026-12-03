## What is an IPv6 link-local address?

IPv6 link-local addresses are used by devices on the same network link for tasks such as neighbor discovery. They belong to `fe80::/10`, and routers keep link-local traffic on that link. This converter derives one possible link-local address from a 48-bit MAC address using the Modified EUI-64 method in [RFC 4291](https://www.rfc-editor.org/rfc/rfc4291.html#appendix-A).

### When to Use It

Use **Single address** to check one mapping or **Batch** to convert a device inventory and bring the results into a spreadsheet. To find the address a device actually uses, check its network settings. Devices may use a manually assigned address or a different interface identifier, such as those described in [RFC 8064](https://www.rfc-editor.org/rfc/rfc8064.html).

### How EUI-64 Mapping Works

1. Normalize the MAC address to 48 bits.
2. Flip the `U/L bit` in the first byte.
3. Insert `ff:fe` in the middle to create a 64-bit interface identifier.
4. Place the interface identifier after `fe80::` to form the link-local address.

### Accepted Input Formats

- `00:11:22:33:44:55`
- `00-11-22-33-44-55`
- `0011.2233.4455`
- `001122334455`

### Batch conversion and CSV export

Select **Batch**, then paste one MAC address per line. For example, `00:11:22:33:44:55` becomes `fe80::211:22ff:fe33:4455`, and `AA-BB-CC-DD-EE-FF` becomes `fe80::a8bb:ccff:fedd:eeff`. You can mix supported MAC formats in the same list.

Each result keeps its original line number and MAC address, including repeated entries. Blank lines are skipped, and invalid lines are marked so you can fix them in place. **Download CSV** exports the successful rows in input order, with the fields `line`, `mac_address`, and `ipv6_link_local`. Conversion and export run in the browser.

### Optional Interface Suffix

Enter an interface such as `eth0` or `en0` when a local command needs a zone index to choose the network link. The converter adds `%` and appends the interface to the single result or to every result in the batch. Leave the field blank for plain IPv6 addresses.
