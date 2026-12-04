## Open a PCAP or PCAPNG capture

Choose **Open capture** or drop a `.pcap` or `.pcapng` file into the viewer. Use an existing capture from Wireshark, tcpdump, or another packet capture tool. The example shows both UDP and TCP conversations. Files are read on your device in a browser worker.

## Read packet times, addresses, and lengths

**Packets** lists each frame in capture order. Time is measured in seconds from the first timestamp shown above the table. Packet lengths are the original lengths recorded by the capture. Depending on the capture settings, fewer bytes may have been saved. Filter by a protocol, IP address, or port to find traffic quickly.

## Compare conversations and check supported formats

**Conversations** groups traffic between two endpoints in both directions and totals the packet counts and original bytes. The viewer recognizes Ethernet, raw IP, loopback, and Linux cooked captures, and reads IPv4, IPv6, TCP, UDP, ICMP, and ARP headers. Other link types still show packet times and lengths when the file contains them. The preview reads up to 200,000 packets and summarizes those packets. Packet contents stay out of the preview.
