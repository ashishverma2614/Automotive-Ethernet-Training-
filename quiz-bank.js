/* ═══════════════════════════════════════════════════════
   AUTOMOTIVE ETHERNET — EXPANDED QUIZ BANK
   20 questions × 9 sections = 180 questions
   Mix: easy → medium → hard · scenario-based
═══════════════════════════════════════════════════════ */
window.QUIZ_BANK = [

/* ── SECTION 1 · Why Automotive Ethernet ── */
[
{q:"What is the maximum data rate of CAN 2.0?",opts:["125 Kbps","500 Kbps","1 Mbps","10 Mbps"],correct:2,exp:"CAN 2.0 tops out at 1 Mbps. CAN FD extends this to 8 Mbps."},
{q:"How heavy can a traditional automotive wiring harness become?",opts:["~5 kg","~15 kg","~30 kg","Up to 50 kg"],correct:3,exp:"Wiring harnesses can weigh up to 50 kg — heavier than some small engines."},
{q:"A modern luxury vehicle has approximately how many ECUs?",opts:["10–20","30–50","100–150","500+"],correct:2,exp:"Modern vehicles carry 100–150 ECUs across powertrain, chassis, body, infotainment and ADAS domains."},
{q:"What bandwidth does a single surround-view camera system typically need?",opts:["~10 Mbps","~100 Mbps","~400 Mbps","~4 Gbps"],correct:2,exp:"~400 Mbps for compressed multi-camera surround view; raw uncompressed feeds can reach 4 Gbps+."},
{q:"Which legacy bus is being phased out in favour of Ethernet?",opts:["LIN","CAN FD","FlexRay","All of the above"],correct:2,exp:"FlexRay is being phased out. LIN remains for low-cost nodes; CAN FD coexists during transition."},
{q:"What does 'zonal architecture' replace?",opts:["Domain controllers","Distributed ECU mesh by function","The OBD-II port","Wi-Fi connectivity"],correct:1,exp:"Zonal architecture groups ECUs by physical vehicle zone instead of function, connected to a central backbone."},
{q:"What harness length reduction does zonal architecture typically achieve?",opts:["~5%","~15%","Up to 30%","Over 60%"],correct:2,exp:"Up to 30% — significant weight and cost savings."},
{q:"Which IEEE standard family covers Automotive Ethernet?",opts:["IEEE 802.11","IEEE 802.3","IEEE 1394","IEEE 1588"],correct:1,exp:"IEEE 802.3 — specifically 802.3bw (100BASE-T1) and 802.3bp (1000BASE-T1)."},
{q:"What is a key advantage of OTA updates enabled by Ethernet?",opts:["Eliminates ECUs","Removes need for diagnostics","Workshop-only firmware updates become wireless","Replaces CAN entirely"],correct:2,exp:"OTA wirelessly delivers firmware updates that previously required dealer visits and hours of diagnostic-tool time."},
{q:"What does TSN add to standard Ethernet?",opts:["Encryption","Determinism, time-sync, traffic shaping","Higher bandwidth","Lower cost"],correct:1,exp:"TSN (IEEE 802.1) adds determinism, time synchronisation, and traffic shaping — enabling safety-critical ADAS data to coexist with infotainment."},
{q:"What automotive software platform standardises Ethernet stack interoperability?",opts:["Linux","AUTOSAR (Classic and Adaptive)","Android Automotive","ROS"],correct:1,exp:"AUTOSAR (Classic for deterministic ECUs, Adaptive for high-compute platforms) standardises automotive software architecture including Ethernet."},
{q:"Which is NOT a problem with legacy CAN?",opts:["Limited bandwidth","Multi-master arbitration overhead","High cost per pin compared to Ethernet","Wired error correction"],correct:2,exp:"CAN is actually cheaper per pin; the issues are bandwidth, arbitration, and harness complexity at scale."},
{q:"How many wires does 100BASE-T1 use?",opts:["4 wires (2 pairs)","8 wires (4 pairs)","2 wires (1 pair)","1 wire + ground"],correct:2,exp:"Single unshielded twisted pair (UTP) — 2 wires — for the entire 100 Mbps full-duplex link."},
{q:"MOST bus is replaced by Ethernet in which domain primarily?",opts:["Powertrain","Chassis","Infotainment","Body control"],correct:2,exp:"MOST was the legacy infotainment bus; Ethernet has fully replaced it in modern vehicles."},
{q:"A radar sensor producing 100 Mbps point cloud data — which protocol can carry it?",opts:["LIN","CAN FD","FlexRay","100BASE-T1 / 1000BASE-T1"],correct:3,exp:"Only Automotive Ethernet has the bandwidth. 100BASE-T1 is borderline; 1000BASE-T1 is comfortable."},
{q:"What does 'central compute architecture' typically use as a backbone speed?",opts:["100 Mbps","1 Gbps","2.5–10 Gbps","100 Gbps"],correct:2,exp:"Central compute and zonal backbones increasingly use 2.5G/5G/10G BASE-T1 for the high-throughput core."},
{q:"What was the first major IEEE 802.3 amendment specifically for automotive?",opts:["802.3ab","802.3bw (100BASE-T1)","802.3z","802.3bp"],correct:1,exp:"IEEE 802.3bw (2015) defined 100BASE-T1 — the first automotive-specific Ethernet PHY standard."},
{q:"Which is NOT an OEM driver for adopting Ethernet?",opts:["ADAS bandwidth needs","Reducing ECU count via consolidation","Replacing all wireless connectivity","Faster software updates"],correct:2,exp:"Ethernet doesn't replace wireless (cellular/Wi-Fi/Bluetooth); it complements them and acts as the in-vehicle backbone."},
{q:"What is BroadR-Reach historically?",opts:["A Broadcom proprietary precursor to 100BASE-T1","An ISO standard for diagnostics","An IEEE 802.11 amendment","A type of CAN transceiver"],correct:0,exp:"BroadR-Reach (Broadcom) was the proprietary technology adopted and standardised by IEEE as 100BASE-T1 in 802.3bw."},
{q:"In a zonal architecture, what is the role of a 'zone controller'?",opts:["Run all ADAS algorithms","Aggregate local-zone ECU traffic onto the backbone Ethernet","Generate gPTP grandmaster time","Replace the central gateway"],correct:1,exp:"Zone controllers act as local hubs — aggregating traffic from nearby ECUs (often via CAN/LIN) and bridging to the central Ethernet backbone."}
],

/* ── SECTION 2 · OSI Model ── */
[
{q:"How many layers does the OSI model have?",opts:["4","5","7","9"],correct:2,exp:"7 layers: Physical, Data Link, Network, Transport, Session, Presentation, Application."},
{q:"At which layer does an Ethernet switch operate?",opts:["L1","L2","L3","L4"],correct:1,exp:"L2 (Data Link) — switches forward based on MAC addresses."},
{q:"What is the PDU at the Network layer?",opts:["Bit","Frame","Packet","Segment"],correct:2,exp:"L3 PDU is a 'packet'. L1=Bits, L2=Frame, L4=Segment(TCP)/Datagram(UDP), L7=Message."},
{q:"SOME/IP operates at which OSI layer?",opts:["L2","L3","L4","L7"],correct:3,exp:"SOME/IP is an Application-layer (L7) protocol for service-oriented ECU communication."},
{q:"Why are L5 and L6 not separately implemented in automotive Ethernet?",opts:["They are obsolete","Their functions absorbed into L7 protocols (e.g. SOME/IP serialisation)","Hardware handles them","They were never standardised"],correct:1,exp:"L5/L6 functions (session, presentation/serialisation) are folded into L7 protocols. SOME/IP handles serialisation; TLS could handle presentation crypto."},
{q:"What does 'encapsulation' mean in the OSI context?",opts:["Encrypting data","Each layer wrapping the layer above's PDU with its own header","Compressing payloads","Routing across networks"],correct:1,exp:"Encapsulation: each layer wraps the layer above's PDU with its own header (and possibly trailer) before passing down."},
{q:"What does an Ethernet router operate at?",opts:["L1","L2","L3","L7"],correct:2,exp:"Routers operate at L3 (Network) — they forward IP packets between subnets based on routing tables."},
{q:"What is the 'SAP' (Service Access Point)?",opts:["A type of memory","The well-defined interface between adjacent OSI layers","A diagnostic protocol","A type of frame"],correct:1,exp:"SAP is the standard interface between adjacent layers — e.g. L4-L3 SAP includes 'send IP packet with these headers'."},
{q:"Which layer is responsible for end-to-end reliable delivery?",opts:["L1","L2","L4 (Transport)","L7"],correct:2,exp:"L4 (Transport) — TCP provides reliable delivery; UDP provides minimal transport without reliability."},
{q:"DDS in AUTOSAR Adaptive operates at which layer?",opts:["L2","L4","L5","L7"],correct:3,exp:"DDS (Data Distribution Service) is an L7 application-layer protocol for pub/sub data exchange."},
{q:"What is the PDU at L4 for UDP?",opts:["Frame","Packet","Datagram","Message"],correct:2,exp:"UDP PDU is called a 'datagram'. TCP's PDU is a 'segment'."},
{q:"Layer-independence means:",opts:["All layers must use the same hardware","A change at one layer does not require changes at other layers","Layers can skip neighbours","Higher layers control lower layers"],correct:1,exp:"Layer-independence: changing L1 (e.g. 100M to 1G) does not require code changes at L3/L4/L7."},
{q:"Which OSI layer adds the FCS (CRC-32)?",opts:["L1","L2","L3","L4"],correct:1,exp:"FCS is added by L2 (Data Link / Ethernet MAC) for frame integrity checking."},
{q:"DoIP (Diagnostics over IP) is which layer?",opts:["L3","L4","L7","L2"],correct:2,exp:"DoIP (ISO 13400) is an L7 application protocol that uses TCP port 13400."},
{q:"In automotive, IEEE 802.1Q VLAN tagging belongs to which layer?",opts:["L1","L2","L3","L7"],correct:1,exp:"802.1Q VLAN tags are inserted in the L2 Ethernet header."},
{q:"On receive, which order are headers stripped?",opts:["L7 first, L1 last","L1 first, L7 last","All simultaneously","Random order"],correct:1,exp:"On receive, headers are stripped from outermost in (L1 first, then L2, L3, L4, finally L7) — reverse of encapsulation."},
{q:"Which layer determines port numbers?",opts:["L2","L3","L4","L7"],correct:2,exp:"L4 — TCP and UDP use 16-bit port numbers to identify services on a host."},
{q:"What is the typical 'PHY' in automotive Ethernet terminology?",opts:["L2 controller","L1 transceiver chip","L3 router","L7 software stack"],correct:1,exp:"PHY = physical layer transceiver (L1) — the chip that converts MAC bytes to wire signals."},
{q:"AUTOSAR Adaptive vs Classic — which uses POSIX OS and Ethernet-first?",opts:["Classic","Adaptive","Both equally","Neither"],correct:1,exp:"AUTOSAR Adaptive runs on POSIX (Linux/QNX) and uses Ethernet/SOME/IP/DDS as primary. Classic is for deterministic ECUs (often CAN-based)."},
{q:"What is true about layer 'peer-to-peer' communication?",opts:["Each layer logically communicates with its peer on the remote node","All layers communicate with all other layers","Only L7 communicates with peer","Peer comms only at L1"],correct:0,exp:"Each layer logically communicates with its peer (e.g. TCP-to-TCP) but physically only exchanges PDUs through its lower layers."}
],

/* ── SECTION 3 · Physical Layer ── */
[
{q:"What encoding scheme does 100BASE-T1 use?",opts:["NRZ","Manchester","PAM3","PAM4"],correct:2,exp:"100BASE-T1 uses PAM3 — 3 voltage levels: +1, 0, −1."},
{q:"How many voltage levels in PAM3?",opts:["2","3","4","8"],correct:1,exp:"3 levels: +1V, 0V, −1V."},
{q:"What is the 100BASE-T1 line code?",opts:["8B/10B","4B/5B","3B2T","64B/66B"],correct:2,exp:"3B2T — 3 binary bits map to 2 ternary symbols, giving 100 Mbps at ~66 MBaud."},
{q:"What is the 100BASE-T1 symbol rate?",opts:["~25 MBaud","~66 MBaud","~125 MBaud","~750 MBaud"],correct:1,exp:"~66 MBaud — 100 Mbps achieved through 3B2T encoding."},
{q:"How does 100BASE-T1 achieve full-duplex on one pair?",opts:["Time division","Frequency division","Echo cancellation DSP","Parallel wires"],correct:2,exp:"Echo cancellation: each PHY subtracts its own transmitted signal from the mixed line signal to recover the remote signal."},
{q:"What FEC does 1000BASE-T1 use?",opts:["Reed-Solomon","Hamming","LDPC","CRC-32 only"],correct:2,exp:"1000BASE-T1 uses LDPC (Low-Density Parity-Check) FEC for the higher SNR demands of gigabit signalling."},
{q:"Automotive PHY temperature range?",opts:["0°C to +70°C","−20°C to +85°C","−40°C to +125°C","−55°C to +200°C"],correct:2,exp:"AEC-Q100 Grade 0: −40°C to +125°C for engine bay use."},
{q:"What IEEE standard defines 100BASE-T1?",opts:["802.3ab","802.3bw","802.3bp","802.3bz"],correct:1,exp:"IEEE 802.3bw (2015) defines 100BASE-T1; 802.3bp defines 1000BASE-T1."},
{q:"What is the cable impedance for automotive Ethernet?",opts:["50 Ω","75 Ω","100 Ω ± 15%","120 Ω"],correct:2,exp:"100 Ω ± 15% for the differential pair."},
{q:"What does 'MDI' stand for?",opts:["Medium Dependent Interface","Master Data Identifier","Multi-Drop Interface","Modulation Decode Index"],correct:0,exp:"MDI = Medium Dependent Interface — the transformer-coupled connection from PHY to cable."},
{q:"In 100BASE-T1, who controls the symbol clock?",opts:["Both ends equally","The MDI master","The MDI slave","Auto-rotates"],correct:1,exp:"MDI master sources the clock; slave recovers it from received symbols."},
{q:"What happens during link training?",opts:["Encryption keys exchanged","Echo cancellation coefficients calibrated","IP addresses assigned","ECUs are flashed"],correct:1,exp:"Link training calibrates echo cancellation DSP coefficients before normal data flow."},
{q:"Why is differential signalling used?",opts:["Higher voltage","Cancels common-mode noise + reduces emissions","Lower cost","Simpler wiring"],correct:1,exp:"Differential signalling on twisted pair cancels external EMI and reduces own emissions — critical in EMI-noisy vehicles."},
{q:"Which 1000BASE-T1 symbol rate?",opts:["~66 MBaud","~125 MBaud","~750 MBaud","~1.25 GBaud"],correct:2,exp:"~750 MBaud with PAM3 + LDPC FEC for 1 Gbps."},
{q:"What does 3B2T 110 map to in PAM3 symbols?",opts:["(+1, +1)","(0, 0)","(−1, −1)","(+1, 0)"],correct:1,exp:"110 → (0, 0) per the 3B2T mapping table."},
{q:"What is 'auto-negotiation' for in 100BASE-T1?",opts:["IP allocation","Speed/capability advertisement and master/slave roles","ARP","DHCP"],correct:1,exp:"Auto-negotiation advertises speeds and assigns master/slave PHY roles before link-up."},
{q:"PAM3 symbol +1 corresponds to what voltage on the line?",opts:["+5V","+1V differential","+12V","0V"],correct:1,exp:"≈+1V differential on the twisted pair (low voltage by design for EMI control)."},
{q:"What is local loopback mode used for?",opts:["Encryption","PHY self-test — TX reflects to own RX","Power saving","Time sync"],correct:1,exp:"Local loopback: PHY internally loops its TX path to its RX for self-diagnostic testing."},
{q:"A 'link fault' means:",opts:["No power","Signal present but training failed","FCS errors","Wrong VLAN"],correct:1,exp:"Link fault = signal detected on wire but link training (echo cancel calibration) did not converge."},
{q:"Why is shielding usually NOT needed in automotive Ethernet?",opts:["Lower frequencies","Twisted-pair differential signalling cancels EMI sufficiently","Cars have no EMI","Plastic cables"],correct:1,exp:"The tight twist of the pair + differential signalling cancels external EMI and own emissions, eliminating the need for shielding (which adds cost/weight)."}
],

/* ── SECTION 4 · Data Link ── */
[
{q:"Length of an Ethernet MAC address?",opts:["4 bytes","6 bytes","8 bytes","16 bytes"],correct:1,exp:"6 bytes (48 bits) — first 3 are OUI (manufacturer), last 3 are device-specific."},
{q:"Broadcast MAC address?",opts:["00:00:00:00:00:00","FF:FF:FF:FF:FF:FF","01:00:5E:00:00:00","FE:80:00:00:00:00"],correct:1,exp:"FF:FF:FF:FF:FF:FF is the broadcast MAC — received by all stations on the segment."},
{q:"EtherType for IPv4?",opts:["0x0800","0x0806","0x86DD","0x8100"],correct:0,exp:"0x0800 = IPv4. 0x0806=ARP, 0x86DD=IPv6, 0x8100=VLAN."},
{q:"EtherType for ARP?",opts:["0x0800","0x0806","0x86DD","0x8100"],correct:1,exp:"0x0806 = ARP."},
{q:"Length of FCS field?",opts:["2 bytes","4 bytes (CRC-32)","8 bytes","16 bytes"],correct:1,exp:"FCS = 4 bytes, CRC-32 over the entire frame from Dst MAC through end of payload."},
{q:"Minimum Ethernet frame payload size?",opts:["0","46 bytes","64 bytes","1500 bytes"],correct:1,exp:"46-byte minimum payload (padded if needed) — designed for half-duplex collision detection timing."},
{q:"Maximum standard payload (non-jumbo)?",opts:["46 bytes","1500 bytes","9000 bytes","65535 bytes"],correct:1,exp:"1500 bytes is the standard MTU."},
{q:"VLAN tag length?",opts:["2 B","4 B","6 B","8 B"],correct:1,exp:"802.1Q VLAN tag is 4 bytes: TPID (2B) + TCI (2B containing PCP, DEI, VID)."},
{q:"VLAN PCP field bit-width?",opts:["1 bit","3 bits","4 bits","8 bits"],correct:1,exp:"3 bits → 8 priority levels (0–7) used for traffic prioritisation including TSN scheduling."},
{q:"Highest VLAN priority typically used for:",opts:["Best effort","Background","Network control / gPTP","Voice"],correct:2,exp:"PCP 7 = Network Control — used by gPTP and other critical network management."},
{q:"What does a switch do with an unknown destination MAC?",opts:["Drops it","Floods to all ports except input port","Sends ARP","Buffers indefinitely"],correct:1,exp:"Flooding: unknown unicast goes to all ports except where it came from. The destination's reply teaches the switch."},
{q:"Switch CAM table entry typical age timeout?",opts:["~5 sec","~30 sec","~300 sec","~1 hour"],correct:2,exp:"~300 seconds (5 min) is typical — entries refresh on every receive."},
{q:"VLAN ID field width?",opts:["8 bits","12 bits","16 bits","24 bits"],correct:1,exp:"VID is 12 bits → 4096 possible VLANs (0 and 4095 reserved)."},
{q:"Where is VLAN tag placed in the frame?",opts:["Before preamble","After Src MAC, before EtherType","After EtherType","In the payload"],correct:1,exp:"VLAN tag inserts after Src MAC and before the original EtherType field."},
{q:"What does CAM stand for?",opts:["Content Addressable Memory","Carrier Access Method","Channel Allocation Map","Coded Access Modulation"],correct:0,exp:"CAM = Content Addressable Memory — fast lookup by content (MAC address) in switches."},
{q:"Multicast MAC addresses have which bit set?",opts:["LSB of byte 1 = 1","MSB of byte 6 = 1","All bytes = 0xFF","First bit of OUI = 0"],correct:0,exp:"Multicast: LSB of the first byte = 1 (e.g. 01:xx:xx:xx:xx:xx). Unicast has it = 0."},
{q:"What is the TPID for 802.1Q VLAN tag?",opts:["0x0800","0x0806","0x8100","0x88F7"],correct:2,exp:"TPID 0x8100 identifies a VLAN-tagged frame."},
{q:"What does DEI in VLAN TCI stand for?",opts:["Device ID","Drop Eligible Indicator","Direct Ethernet Interrupt","Data Encryption Indicator"],correct:1,exp:"DEI = Drop Eligible Indicator (1 bit) — marks frame as eligible for drop under congestion."},
{q:"Frame fails FCS check — what happens?",opts:["TCP retransmits L2","ICMP error sent","Switch silently drops","Frame is corrected"],correct:2,exp:"Switch silently discards FCS-failed frames. No L2 notification; only upper layers (e.g. TCP) detect via timeout."},
{q:"OUI is assigned by:",opts:["Each OEM internally","IEEE","ISO","SAE"],correct:1,exp:"OUI (Organisationally Unique Identifier — first 3 MAC bytes) is assigned by IEEE."}
],

/* ── SECTION 5 · Network Layer ── */
[
{q:"IPv4 address length?",opts:["32 bits","64 bits","128 bits","256 bits"],correct:0,exp:"IPv4 = 32 bits, written as four octets (e.g. 10.0.1.10)."},
{q:"IPv6 address length?",opts:["32 bits","64 bits","128 bits","256 bits"],correct:2,exp:"IPv6 = 128 bits, written as 8 hex groups (e.g. fe80::1)."},
{q:"Default subnet mask /24 in dotted decimal?",opts:["255.0.0.0","255.255.0.0","255.255.255.0","255.255.255.255"],correct:2,exp:"/24 = 255.255.255.0 — the first 24 bits are network."},
{q:"How many host addresses in a /24?",opts:["256","254 (excluding network and broadcast)","65536","1024"],correct:1,exp:"256 total, but network address (.0) and broadcast (.255) are reserved → 254 usable hosts."},
{q:"What is ARP used for?",opts:["IP→MAC resolution","DNS lookup","Routing","Authentication"],correct:0,exp:"ARP resolves IP addresses to MAC addresses on the local subnet."},
{q:"In IPv6, ARP is replaced by:",opts:["DNS","NDP (Neighbor Discovery Protocol)","DHCP","SLAAC"],correct:1,exp:"NDP — Neighbor Discovery Protocol uses ICMPv6 messages."},
{q:"Default TTL value typically?",opts:["8","32","64","255"],correct:2,exp:"64 is the typical default TTL for Linux-based stacks; Windows uses 128."},
{q:"What does TTL prevent?",opts:["Frame collisions","Routing loops","DDoS","Encryption errors"],correct:1,exp:"TTL is decremented at each router; reaches 0 → packet dropped → prevents infinite routing loops."},
{q:"Length of standard IPv4 header?",opts:["8 B","20 B","40 B","60 B"],correct:1,exp:"20 bytes minimum (no options); up to 60 bytes with options. IHL field = header length / 4."},
{q:"Length of fixed IPv6 header?",opts:["20 B","40 B","60 B","Variable"],correct:1,exp:"IPv6 fixed header is 40 bytes (extensions chained as separate headers)."},
{q:"Protocol number for TCP?",opts:["1","6","17","89"],correct:1,exp:"6 = TCP. 1=ICMP, 17=UDP, 89=OSPF."},
{q:"Protocol number for UDP?",opts:["1","6","17","41"],correct:2,exp:"17 = UDP."},
{q:"Protocol number for ICMP?",opts:["1","6","17","89"],correct:0,exp:"1 = ICMP."},
{q:"DSCP 46 (EF) is used for:",opts:["Best effort","Background","Expedited Forwarding — safety critical","Network control"],correct:2,exp:"EF (Expedited Forwarding) — lowest latency/jitter; for ADAS safety streams."},
{q:"AUTOSAR link-local subnet (no DHCP)?",opts:["10.0.0.0/8","172.16.0.0/12","192.168.0.0/16","169.254.0.0/16"],correct:3,exp:"169.254.0.0/16 is the IPv4 link-local range (RFC 3927) — used when no DHCP is available."},
{q:"Why use static IPs for safety-critical ECUs?",opts:["Cheaper","Faster boot — no DHCP delay","Encrypted by default","Smaller addresses"],correct:1,exp:"DHCP introduces variable startup delay. Safety ECUs need immediate, deterministic network presence on power-up."},
{q:"Default gateway is used when:",opts:["Always","Destination is on the same subnet","Destination is on a different subnet","ARP fails"],correct:2,exp:"When dst IP is outside local subnet, packet is sent to the default gateway for routing."},
{q:"ICMP is primarily for:",opts:["Bulk data","Diagnostics and error reporting","Routing","Authentication"],correct:1,exp:"ICMP carries diagnostic messages (echo/ping) and error reports (Destination Unreachable, Time Exceeded)."},
{q:"What is SLAAC?",opts:["Static IP","Stateless Address Autoconfiguration (IPv6)","Service Layer ACL","A type of router"],correct:1,exp:"SLAAC — IPv6 hosts auto-configure address from router advertisement + interface ID, without DHCP."},
{q:"Header checksum is recomputed by routers because:",opts:["Encryption","TTL is decremented at each hop, changing the header","Source IP changes","NAT"],correct:1,exp:"Routers decrement TTL → header changes → checksum must be recomputed (IPv4 only; IPv6 dropped header checksum)."}
],

/* ── SECTION 6 · Transport ── */
[
{q:"How many bytes is the minimum TCP header?",opts:["8","16","20","40"],correct:2,exp:"20 bytes minimum (no options); up to 60 bytes with options."},
{q:"How many bytes is the UDP header?",opts:["4","8","12","20"],correct:1,exp:"UDP header is fixed 8 bytes: src port, dst port, length, checksum."},
{q:"TCP 3-way handshake order?",opts:["SYN, ACK, FIN","SYN, SYN-ACK, ACK","ACK, SYN, RST","SYN, SYN, ACK"],correct:1,exp:"Client SYN → Server SYN-ACK → Client ACK. Then data flows."},
{q:"Which is connectionless?",opts:["TCP","UDP","Both","Neither"],correct:1,exp:"UDP is connectionless — no handshake, send immediately."},
{q:"DoIP uses which port?",opts:["80","443","13400","30490"],correct:2,exp:"DoIP TCP/UDP port 13400 (ISO 13400)."},
{q:"SOME/IP default port?",opts:["13400","30490","443","123"],correct:1,exp:"30490 (UDP for events, TCP for method calls, UDP multicast for SOME/IP-SD)."},
{q:"DHCP server port?",opts:["53","67","68","123"],correct:1,exp:"DHCP server: UDP 67. Client: UDP 68."},
{q:"PTP/gPTP event message port?",opts:["123","319","320","443"],correct:1,exp:"PTP event port: UDP 319 (general msgs use 320). Note: gPTP often runs over Ethernet directly (EtherType 0x88F7) without UDP."},
{q:"TCP flag for connection initiation?",opts:["ACK","SYN","FIN","RST"],correct:1,exp:"SYN — synchronize sequence numbers; sent by client to start handshake."},
{q:"TCP flag for graceful close?",opts:["SYN","FIN","RST","URG"],correct:1,exp:"FIN — finished sending; bidirectional FIN/ACK exchange closes the connection."},
{q:"TCP flag for immediate abort?",opts:["FIN","RST","SYN","PSH"],correct:1,exp:"RST resets the connection immediately — no graceful close."},
{q:"What does TCP Window Size control?",opts:["Maximum frame size","Receiver buffer size for flow control","Encryption key length","Number of retransmits"],correct:1,exp:"Window = receiver-advertised buffer space. Sender must not send more unacknowledged bytes than the window."},
{q:"Ephemeral ports are assigned in which range typically?",opts:["0–1023","1024–49151","49152–65535","65536+"],correct:2,exp:"49152–65535 per IANA recommendation for client-side ephemeral ports."},
{q:"For OTA firmware flashing, which transport is correct?",opts:["UDP — speed matters","TCP — every byte must arrive","Either is fine","Both in parallel"],correct:1,exp:"TCP — firmware integrity is paramount; a single corrupt byte could brick the ECU. TCP guarantees correctness."},
{q:"For radar point cloud streaming at 100 Hz, choose:",opts:["UDP — stale data is useless","TCP — reliability","ICMP","ARP"],correct:0,exp:"UDP — by the time TCP retransmits stale radar data, the car has moved. Freshness > correctness for streaming sensors."},
{q:"What does 'PSH' flag tell receiver?",opts:["Encryption","Push data to application immediately, do not buffer","Pause sending","Reset connection"],correct:1,exp:"PSH = push immediately to the application — useful for interactive/low-latency data."},
{q:"TCP retransmission is triggered by:",opts:["Always after each segment","RTO timeout or duplicate ACKs","ICMP","FIN flag"],correct:1,exp:"Retransmission triggers: RTO (Retransmission Time Out) expiry, or 3 duplicate ACKs (fast retransmit)."},
{q:"SOME/IP-TP enables:",opts:["Encryption","Segmentation of large payloads over UDP","Connection multiplexing","Time sync"],correct:1,exp:"SOME/IP-TP segments payloads larger than UDP MTU across multiple datagrams with reassembly at the receiver."},
{q:"UDP checksum in IPv4 is:",opts:["Mandatory","Optional (but recommended)","Same as IP checksum","32 bits"],correct:1,exp:"Optional in IPv4 (zero=disabled), mandatory in IPv6."},
{q:"Sequence numbers in TCP are:",opts:["Per packet","Per byte of the stream","Per session","Per port"],correct:1,exp:"TCP sequence numbers count BYTES of the stream, not packets — enabling precise byte-level retransmission."}
],

/* ── SECTION 7 · Application ── */
[
{q:"SOME/IP header length?",opts:["8 B","12 B","16 B","20 B"],correct:2,exp:"SOME/IP header is 16 bytes fixed."},
{q:"SOME/IP Service ID size?",opts:["1 B","2 B","4 B","8 B"],correct:1,exp:"Service ID is 16 bits (2 bytes)."},
{q:"SOME/IP message type 0x02 means:",opts:["REQUEST","REQUEST_NO_RETURN","NOTIFICATION","RESPONSE"],correct:2,exp:"0x02 = NOTIFICATION (event, no response expected)."},
{q:"SOME/IP message type 0x80 means:",opts:["REQUEST","NOTIFICATION","RESPONSE","ERROR"],correct:2,exp:"0x80 = RESPONSE (reply to a REQUEST)."},
{q:"SOME/IP-SD message 'OfferService' announces:",opts:["A method call","Service availability to subscribers","An error","Time sync"],correct:1,exp:"OfferService — server multicasts to announce a service is available."},
{q:"DoIP port?",opts:["80","443","13400","30490"],correct:2,exp:"DoIP uses TCP/UDP port 13400 (ISO 13400)."},
{q:"UDS service 0x22 is:",opts:["DiagnosticSessionControl","ReadDataByIdentifier","WriteDataByIdentifier","SecurityAccess"],correct:1,exp:"0x22 = ReadDataByIdentifier."},
{q:"UDS service 0x27 is:",opts:["ReadDTC","SecurityAccess (seed/key)","RoutineControl","RequestDownload"],correct:1,exp:"0x27 = SecurityAccess — seed/key challenge for unlocking secured services."},
{q:"UDS firmware download sequence is:",opts:["0x10/0x11/0x12","0x22/0x2E","0x34/0x36/0x37","0x14/0x19"],correct:2,exp:"0x34=RequestDownload, 0x36=TransferData, 0x37=RequestTransferExit — the firmware flash sequence."},
{q:"SOME/IP serialisation byte order?",opts:["Little-endian","Big-endian (network byte order)","Mixed","Configurable"],correct:1,exp:"Big-endian (network byte order) by default in SOME/IP, matching IP networking convention."},
{q:"SOME/IP Return Code 0x00 means:",opts:["E_NOT_OK","E_OK","E_TIMEOUT","E_UNKNOWN_SERVICE"],correct:1,exp:"0x00 = E_OK (success)."},
{q:"SOME/IP Return Code 0x06 means:",opts:["E_OK","E_NOT_OK","E_TIMEOUT","E_UNKNOWN_METHOD"],correct:2,exp:"0x06 = E_TIMEOUT."},
{q:"SOME/IP-SD typically uses which transport?",opts:["TCP unicast","UDP unicast","UDP multicast","ICMP"],correct:2,exp:"SOME/IP-SD uses UDP multicast for service discovery announcements (FindService, OfferService)."},
{q:"DoIP message 0x0001 is:",opts:["RoutingActivation","Vehicle Identification Request","Diagnostic Message","Alive Check"],correct:1,exp:"0x0001 = Vehicle Identification Request — discover ECUs on the vehicle."},
{q:"DoIP message 0x8001 is:",opts:["Vehicle Identification","Routing Activation","Diagnostic Message (wraps UDS)","Alive Check"],correct:2,exp:"0x8001 wraps a UDS diagnostic message."},
{q:"What does 'service-oriented' mean in SOME/IP context?",opts:["File transfer","Methods, events, fields exposed as services with discoverable interfaces","Request/response only","Web services"],correct:1,exp:"Service-oriented: each ECU exposes services (sets of methods/events/fields) discoverable at runtime via SD."},
{q:"AUTOSAR COM stack handles:",opts:["Encryption","Signal serialisation/deserialisation per ARXML","Routing","Display rendering"],correct:1,exp:"COM stack converts application signals (uint8/16/float) to/from network byte representations per ARXML config."},
{q:"REQUEST_NO_RETURN (0x01) is used when:",opts:["Errors must be reported","Fire-and-forget call (no response needed)","TCP connection","Multicast required"],correct:1,exp:"0x01 = REQUEST_NO_RETURN — fire-and-forget; no response expected from the server."},
{q:"SubscribeEventgroup is sent to:",opts:["Discover services","Subscribe to events from an offered service","Disconnect","Authenticate"],correct:1,exp:"After receiving an OfferService, a client sends SubscribeEventgroup to start receiving its events."},
{q:"Session ID in SOME/IP is used for:",opts:["Encryption","Matching responses to requests / detecting duplicates","Routing","Time sync"],correct:1,exp:"Session ID increments per message; allows matching responses to requests and detecting duplicates."}
],

/* ── SECTION 8 · gPTP ── */
[
{q:"What standard defines gPTP?",opts:["IEEE 802.3bw","IEEE 802.1AS","IEEE 1588","IEEE 802.1Q"],correct:1,exp:"IEEE 802.1AS — the gPTP (generalised PTP) profile of IEEE 1588."},
{q:"100 ppm crystal drifts how much per second?",opts:["1 ns","100 ns","100 µs","1 ms"],correct:2,exp:"100 ppm × 1s = 100 µs per second."},
{q:"Target gPTP sync accuracy in vehicles?",opts:["1 ms","100 µs","<1 µs","1 ns"],correct:2,exp:"<1 µs across all vehicle ECUs is the typical target."},
{q:"Default Sync interval in gPTP automotive profile?",opts:["10 ms","31.25 ms","125 ms","1 s"],correct:2,exp:"125 ms is the default; 31.25 ms in fast mode."},
{q:"EtherType for gPTP?",opts:["0x0800","0x88F7","0x8100","0x86DD"],correct:1,exp:"0x88F7 — IEEE 1588/802.1AS messages over raw Ethernet."},
{q:"Which message follows Sync in 2-step mode?",opts:["Announce","Follow_Up","Delay_Req","Delay_Resp"],correct:1,exp:"Follow_Up carries the precise t1 timestamp of the Sync (which couldn't be inserted in time)."},
{q:"Which message measures propagation delay?",opts:["Sync only","Pdelay_Req / Pdelay_Resp (peer delay) or Delay_Req/Delay_Resp","Announce","Management"],correct:1,exp:"Path delay is measured via Pdelay_Req/Pdelay_Resp exchange (or Delay_Req/Resp in end-to-end mode)."},
{q:"Offset formula?",opts:["(t2−t1)+(t4−t3)","((t2−t1)−(t4−t3))/2","t4−t1","t3−t2"],correct:1,exp:"Offset = ((t2−t1) − (t4−t3)) / 2."},
{q:"Path delay formula?",opts:["((t2−t1)+(t4−t3))/2","t4−t1","t2−t1","t3−t2"],correct:0,exp:"Delay = ((t2−t1) + (t4−t3)) / 2."},
{q:"BMCA selects grandmaster based on (highest priority first):",opts:["IP address","clockClass, then clockAccuracy, then variance, then priority","Random","First boot"],correct:1,exp:"BMCA: priority1 → clockClass → clockAccuracy → offsetScaledLogVariance → priority2 → clockIdentity."},
{q:"clockClass 6 means:",opts:["Default free-running","Application-specific","GPS/GNSS-locked (best)","No clock"],correct:2,exp:"clockClass 6 = primary reference, GPS-locked. clockClass 248 = default free-running."},
{q:"clockClass 248 is:",opts:["Best","Worst (default free-running)","GPS holdover","Reserved"],correct:1,exp:"248 is the default for free-running clocks with no upstream reference."},
{q:"What is a 'transparent clock'?",opts:["A grandmaster","A switch that adds its own residence time to Correction Field","A slave","An ARP entry"],correct:1,exp:"Transparent clock (TC) = switch that measures and adds its packet residence time to the Correction Field."},
{q:"What is a 'boundary clock'?",opts:["Grandmaster only","A switch acting as both slave (upstream) and master (downstream), regenerating gPTP","An ECU with no clock","A timing receiver"],correct:1,exp:"BC terminates gPTP from one domain and regenerates it for sub-domains — acts as slave then master."},
{q:"Why does TSN 802.1Qbv depend on gPTP?",opts:["For encryption keys","All switches need synchronised time to open/close gates at scheduled instants","TSN uses gPTP packets","No dependency"],correct:1,exp:"802.1Qbv (Time-Aware Shaper) requires all participating nodes to share a common time base for gate scheduling."},
{q:"802.1Qbu provides:",opts:["VLAN tagging","Frame Preemption — interrupt low-priority TX for express frames","Encryption","Time sync"],correct:1,exp:"802.1Qbu = Frame Preemption: high-priority frames can interrupt mid-transmission low-priority frames."},
{q:"802.1CB provides:",opts:["Time sync","Frame Replication and Elimination for Redundancy","Encryption","VLAN tagging"],correct:1,exp:"802.1CB FRER — duplicates frames over redundant paths; receiver eliminates duplicates."},
{q:"Hardware timestamping is needed because:",opts:["Software is too slow/jittery for ns accuracy","Encryption needs HW","Standards require it","CRC computation"],correct:0,exp:"Software jitter (interrupt latency, scheduler) is microseconds — far worse than the ns-accuracy gPTP needs. Hardware in PHY/MAC stamps on the wire."},
{q:"What is the Correction Field for?",opts:["FCS","Accumulated switch residence time so slave can compensate","IP TTL","ARP cache"],correct:1,exp:"Correction Field accumulates ns of residence time as msg traverses transparent clocks; slave subtracts it for accurate offset."},
{q:"Without gPTP, sensor fusion fails because:",opts:["No bandwidth","Sensors disagree on timestamps → cannot correlate ADAS data","No power","No CRC"],correct:1,exp:"Camera frame at 't' and radar return at 't'' — without sync, you don't know if they describe the same instant. Fusion becomes impossible."}
],

/* ── SECTION 9 · Complete Stack Walkthrough ── */
[
{q:"In our 500 Nm torque example, the SOME/IP payload is what hex value?",opts:["0x0000001F","0x000001F4","0x00001F40","0x001F4000"],correct:1,exp:"500 decimal = 0x1F4 → as uint32 big-endian = 0x000001F4."},
{q:"How big is the SOME/IP PDU after L7 wraps the 4-byte torque?",opts:["4 B","16 B","20 B","28 B"],correct:2,exp:"16 B SOME/IP header + 4 B payload = 20 B."},
{q:"After UDP wraps the SOME/IP, total size?",opts:["20 B","28 B","48 B","72 B"],correct:1,exp:"+8 B UDP header = 28 B."},
{q:"After IPv4 wraps the UDP, total size?",opts:["28 B","48 B","72 B","80 B"],correct:1,exp:"+20 B IPv4 header = 48 B."},
{q:"After Ethernet (with VLAN) wraps the IP, total frame size?",opts:["48 B","60 B","68 B","72 B"],correct:3,exp:"+ 6 (Dst MAC) + 6 (Src MAC) + 4 (VLAN) + 2 (EtherType) + 4 (FCS) = +22 B → 70 B + alignment. With our example values: 72 B."},
{q:"Including preamble + SFD, total bytes on wire?",opts:["72 B","76 B","80 B","100 B"],correct:2,exp:"+ 7 B preamble + 1 B SFD = 80 B on the wire."},
{q:"Which DSCP value indicates Expedited Forwarding?",opts:["0","26","34","46"],correct:3,exp:"DSCP 46 (0x2E) = EF — for low-latency safety-critical traffic."},
{q:"In our example, VLAN PCP is set to:",opts:["0","3","5","7"],correct:2,exp:"From 0xB0 = 1011 0000, top 3 bits = 101 = 5 (Critical Applications)."},
{q:"Source IP 10.0.1.10 in hex bytes?",opts:["0A 00 01 0A","10 00 01 10","0A 00 01 64","00 0A 01 0A"],correct:0,exp:"10=0x0A, 0=0x00, 1=0x01, 10=0x0A → 0A 00 01 0A."},
{q:"Dst MAC AA:BB:CC:DD:EE:11 — is it unicast or multicast?",opts:["Unicast","Multicast","Broadcast","Anycast"],correct:0,exp:"LSB of first byte (0xAA = 10101010) is 0 → unicast."},
{q:"How is dst MAC resolved from dst IP?",opts:["DNS","ARP request","DHCP","BMCA"],correct:1,exp:"ARP — broadcast 'who has 10.0.1.11?' → reply with MAC. Cached for ~20 min."},
{q:"On RX, at which layer is FCS verified?",opts:["L1","L2","L3","L4"],correct:1,exp:"L2 — Ethernet MAC verifies the CRC-32 FCS field. Failure = silent drop."},
{q:"At which layer is the UDP port 30490 used to demux?",opts:["L2","L3","L4","L7"],correct:2,exp:"L4 — UDP destination port routes to the listening socket on the receiving ECU."},
{q:"What is overhead ratio (header bytes / payload bytes) in our example?",opts:["~1×","~5×","~19× (76 hdr / 4 payload)","~100×"],correct:2,exp:"76 bytes of overhead per 4 bytes of payload → ~19× overhead. Why we batch signals when possible."},
{q:"On RX at L1, what does the PHY do first?",opts:["Verify FCS","Decode PAM3 → bytes; recover clock from preamble","Look up MAC","Strip VLAN"],correct:1,exp:"PHY first decodes the PAM3 symbols back to bytes and recovers the symbol clock from the preamble."},
{q:"On wire, transmission time at 100 Mbps for 80 bytes?",opts:["~0.65 µs","~6.4 µs","~64 µs","~640 µs"],correct:1,exp:"80 B × 8 = 640 bits ÷ 100 Mbps = 6.4 µs on the wire."},
{q:"Switch decision is based on:",opts:["Src IP","Dst IP","Dst MAC","Dst Port"],correct:2,exp:"L2 switch forwards based on dst MAC lookup in CAM table."},
{q:"After successful RX through full stack, what does the HMI app receive?",opts:["The full Ethernet frame","Just the 4-byte torque value (500 Nm)","Hex bytes 0x000001F4","The IP header"],correct:1,exp:"After all decapsulation, the application gets the deserialised value: torque = 500 Nm."},
{q:"If FCS fails in our example, what happens to the torque update?",opts:["TCP retransmits at L4","Lost — UDP doesn't retransmit; HMI sees stale value until next event","ARP retries","ICMP error sent"],correct:1,exp:"UDP has no retransmit. The frame is dropped at L2; the HMI never learns the torque changed until the next NOTIFICATION arrives."},
{q:"What's the practical advantage of all this layering?",opts:["Smaller files","A change at L1 (PHY upgrade) requires no change at L7 (app code)","Faster execution","Encryption"],correct:1,exp:"Layer independence — upgrading from 100BASE-T1 to 1000BASE-T1 needs no SOME/IP code changes. The whole point of OSI."}
]

]; /* end QUIZ_BANK */
