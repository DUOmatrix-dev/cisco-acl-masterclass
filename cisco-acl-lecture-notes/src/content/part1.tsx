import { Bullets, Callout, CodeBlock, DataTable, Numbered, P } from "@/components/ui";
import { AclSimulator, DirectionVisual, WildcardLab } from "@/components/visuals";

/* ============================ 1. OUTCOMES ============================ */
export function Outcomes() {
  return (
    <>
      <P>
        This lesson combines the theory of Access Control Lists with hands-on configuration in Cisco Packet
        Tracer. By the end you should be able to build, apply, test and document ACLs on a Cisco router
        without guessing at the syntax.
      </P>
      <div className="my-6 grid gap-3 sm:grid-cols-2">
        {[
          "Explain what an Access Control List is and why network devices use ACLs.",
          "Distinguish standard ACLs from extended ACLs and numbered ACLs from named ACLs.",
          "Explain the meaning of permit, deny, wildcard masks, protocol and port matching.",
          "Choose an appropriate interface and direction for applying an ACL.",
          "Configure, test, troubleshoot and document ACLs on Cisco routers in Packet Tracer.",
          "Apply ACLs to restrict traffic while allowing legitimate network communication.",
        ].map((t, i) => (
          <div
            key={i}
            className="flex gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-700/60 dark:bg-slate-800/40"
          >
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-violet-100 text-[13px] font-bold text-violet-700 dark:bg-violet-500/20 dark:text-violet-300">
              {i + 1}
            </span>
            <p className="text-[14.5px] leading-relaxed text-slate-700 dark:text-slate-200">{t}</p>
          </div>
        ))}
      </div>
      <Callout kind="key" title="Lesson format">
        Every section is written as a step-by-step teaching unit. Sections 10, 11 and 12 are practical labs
        that can be run live in the classroom, and Section 19 doubles as the student assessment brief.
      </Callout>
    </>
  );
}

/* ========================= 2. INTRODUCTION ========================= */
export function Introduction() {
  return (
    <>
      <P>
        An <strong>Access Control List (ACL)</strong> is an ordered set of rules configured on a router or
        Layer 3 switch to decide whether selected packets should be permitted or denied. The device examines
        packet information and compares it with the ACL entries. When a packet matches a rule, the device
        takes the action stated in that rule.
      </P>
      <P>
        A simple way to understand an ACL is to compare it with a <strong>security guard at the entrance of a
        building</strong>. The guard checks each visitor against a set of rules. Some visitors are allowed in,
        while others are refused. Similarly, an ACL checks network traffic and decides whether it may pass
        through an interface.
      </P>

      <h3 className="mt-8 text-[17px] font-bold text-slate-900 dark:text-white">What ACLs are commonly used for</h3>
      <Bullets
        items={[
          "Block unwanted traffic from entering or leaving a network.",
          "Allow only selected hosts or networks to reach particular destinations.",
          "Limit access to services such as web, DNS, SSH or Telnet.",
          "Reduce unnecessary traffic and help control network use.",
          "Enforce a basic network security policy between departments or network segments.",
        ]}
      />

      <Callout kind="warn" title="Important — ACLs are not a complete security solution">
        ACLs are a traffic-filtering mechanism only. They do <strong>not</strong> replace strong authentication,
        encryption, endpoint protection, firewalls with stateful inspection, monitoring or a good security policy.
      </Callout>
    </>
  );
}

/* ========================= 3. PROCESSING ========================= */
export function Processing() {
  return (
    <>
      <P>
        Before you type a single command, it helps to know exactly what the router does with a packet when an
        ACL is attached to an interface.
      </P>
      <Numbered
        items={[
          "The router receives a packet on an interface or prepares to send it out.",
          "If an ACL is applied at that interface and in that direction, the router checks the packet against the ACL.",
          "The router examines ACL entries from top to bottom, in the order they appear.",
          <>The <strong>first matching entry</strong> determines the result. A permit entry allows the packet to continue; a deny entry drops it.</>,
          "If no entry matches, the packet is rejected by the implicit deny at the end of every ACL.",
        ]}
      />

      <Callout kind="key" title="The implicit deny">
        The implicit deny is one of the most important ACL concepts. Even if the administrator does not type a
        final deny command, Cisco ACLs behave as though an invisible <code>deny any</code> statement exists at
        the end. Therefore, traffic not explicitly permitted is denied.
      </Callout>

      <CodeBlock
        title="Example — implicit deny in action"
        code={`access-list 10 permit 192.168.10.0 0.0.0.255
! All other source addresses are implicitly denied.`}
      />
      <P>
        This ACL permits packets whose source address belongs to <code>192.168.10.0/24</code>. Packets from other
        source networks do not match the permit line and are denied by the implicit deny.
      </P>

      <h3 className="mt-8 text-[17px] font-bold text-slate-900 dark:text-white">Try it yourself</h3>
      <P>Enter a source IP below and watch the router walk the list. Edit the ACL live to see how order changes the outcome.</P>
      <AclSimulator />
    </>
  );
}

/* ========================= 4. TERMINOLOGY ========================= */
export function Terminology() {
  return (
    <>
      <P>These terms appear throughout the lesson and in every Cisco ACL textbook. Learn them now and the rest is easy.</P>
      <DataTable
        head={["Term", "Meaning"]}
        rows={[
          [
            <strong key="ace">ACL entry / ACE</strong>,
            "One individual rule inside an ACL.",
          ],
          [<strong key="p">Permit</strong>, "Allow matching traffic to pass the ACL."],
          [<strong key="d">Deny</strong>, "Drop matching traffic at the ACL."],
          [<strong key="sa">Source address</strong>, "The IP address of the device that sent the packet."],
          [<strong key="da">Destination address</strong>, "The IP address of the device the packet is trying to reach."],
          [<strong key="wm">Wildcard mask</strong>, "A mask used in Cisco ACLs to identify which parts of an IP address must match."],
          [<strong key="dir">Direction</strong>, "Inbound (entering an interface) or outbound (leaving an interface)."],
          [<strong key="id">Implicit deny</strong>, "The automatic deny of traffic that does not match any configured entry."],
          [<strong key="host">host keyword</strong>, "Matches one exact IPv4 address."],
          [<strong key="any">any keyword</strong>, "Matches any IPv4 address."],
        ]}
      />
    </>
  );
}

/* ========================= 5. TYPES ========================= */
export function Types() {
  return (
    <>
      <h3 className="text-[17px] font-bold text-slate-900 dark:text-white">5.1 Standard ACLs</h3>
      <P>
        A standard IPv4 ACL filters traffic mainly by the <strong>source IPv4 address</strong>. It does not identify
        the destination IP address, transport protocol or TCP/UDP port in its matching criteria. Standard ACLs are
        therefore useful when the policy is simply to allow or block traffic from particular source networks.
      </P>
      <CodeBlock
        code={`access-list 10 permit 192.168.10.0 0.0.0.255
access-list 10 deny any`}
      />
      <P>
        The first line permits traffic from the <code>192.168.10.0/24</code> network. The second line explicitly
        denies all other sources. The second line is technically redundant because of the implicit deny, but it
        can make the policy easier for students and administrators to read.
      </P>
      <Callout kind="info" title="Placement guidance — standard ACLs">
        Place a standard ACL <strong>close to the destination</strong>, because it can only filter by source and
        may otherwise block that source from reaching destinations it should be allowed to access. This is a
        guideline, not an absolute rule; actual placement depends on the security policy and network design.
      </Callout>

      <h3 className="mt-9 text-[17px] font-bold text-slate-900 dark:text-white">5.2 Extended ACLs</h3>
      <P>An extended IPv4 ACL can filter using more detailed packet information, including:</P>
      <Bullets
        items={[
          "Source IPv4 address and wildcard mask.",
          "Destination IPv4 address and wildcard mask.",
          "IP protocol, such as TCP, UDP or ICMP.",
          "TCP or UDP source and destination port numbers.",
          "Some additional protocol-specific fields, depending on the platform and command syntax.",
        ]}
      />
      <CodeBlock
        title="Permit HTTP from one LAN to a web server"
        code={`access-list 101 permit tcp 192.168.10.0 0.0.0.255 host 192.168.20.10 eq 80`}
      />
      <P>
        This rule permits TCP packets from the <code>192.168.10.0/24</code> network to the host
        <code>192.168.20.10</code> when the destination TCP port is 80 (HTTP).
      </P>
      <Callout kind="info" title="Placement guidance — extended ACLs">
        Place an extended ACL <strong>close to the source</strong> of the traffic being filtered. This can stop
        unwanted traffic early and avoid carrying it across the network. Confirm that the placement does not
        unintentionally block other required traffic.
      </Callout>

      <h3 className="mt-9 text-[17px] font-bold text-slate-900 dark:text-white">5.3 Numbered and named ACLs</h3>
      <DataTable
        head={["ACL form", "Description", "Example"]}
        rows={[
          ["Numbered standard", "Uses a number from the standard ACL range on supported IOS versions.", <code key="a">access-list 10 permit ...</code>],
          ["Numbered extended", "Uses a number from the extended ACL range on supported IOS versions.", <code key="b">access-list 101 deny ...</code>],
          ["Named standard", "Uses a descriptive name and standard matching logic.", <code key="c">ip access-list standard BLOCK_GUESTS</code>],
          ["Named extended", "Uses a descriptive name and extended matching logic.", <code key="d">ip access-list extended WEB_POLICY</code>],
        ]}
      />
      <Callout kind="info" title="Number ranges">
        Number ranges can vary by Cisco IOS family and feature set. In common introductory Cisco IOS examples,
        standard numbered IPv4 ACLs use <strong>1–99</strong> and <strong>1300–1999</strong>, while extended
        numbered IPv4 ACLs use <strong>100–199</strong> and <strong>2000–2699</strong>. Named ACLs are often
        easier to maintain because their names describe their purpose.
      </Callout>
    </>
  );
}

/* ========================= 6. WILDCARD ========================= */
export function Wildcard() {
  return (
    <>
      <P>
        A wildcard mask tells the router <strong>which bits</strong> of an IPv4 address must match. It is the
        inverse of a subnet mask for the common contiguous masks used in basic IPv4 networks.
      </P>
      <DataTable
        head={["Subnet mask", "Wildcard mask", "Typical network size"]}
        rows={[
          [<code key="1">255.255.255.0</code>, <code key="2">0.0.0.255</code>, "/24 — 256 addresses, 254 commonly usable host addresses"],
          [<code key="3">255.255.0.0</code>, <code key="4">0.0.255.255</code>, "/16 — 65,536 addresses"],
          [<code key="5">255.255.255.192</code>, <code key="6">0.0.0.63</code>, "/26 — 64 addresses"],
          [<code key="7">255.255.255.252</code>, <code key="8">0.0.0.3</code>, "/30 — 4 addresses"],
        ]}
      />
      <P>
        A <strong>zero</strong> in a wildcard-mask position means the corresponding address bit must match
        exactly. A <strong>one</strong> means that bit is ignored. For basic subnet masks, the wildcard mask is
        calculated by subtracting each subnet-mask octet from 255.
      </P>
      <CodeBlock
        title="Calculation examples"
        code={`Subnet mask:   255.255.255.0
Wildcard mask:  0.0.0.255

Subnet mask:   255.255.255.192
Wildcard mask:  0.0.0.63`}
      />
      <h3 className="mt-8 text-[17px] font-bold text-slate-900 dark:text-white">Useful keywords</h3>
      <Bullets
        items={[
          <>
            <code>host 192.168.1.10</code> is equivalent to <code>192.168.1.10 0.0.0.0</code> and matches one exact host.
          </>,
          <>
            <code>any</code> is equivalent to <code>0.0.0.0 255.255.255.255</code> and matches any IPv4 address.
          </>,
        ]}
      />
      <Callout kind="warn" title="Do not confuse the two masks">
        A wildcard mask is <strong>not</strong> a subnet mask. In an ACL, the wildcard mask controls matching; it
        is never assigned to an interface.
      </Callout>

      <WildcardLab />
    </>
  );
}

/* ========================= 7. PORTS ========================= */
export function Ports() {
  return (
    <>
      <P>
        Extended ACLs can filter by TCP or UDP port number, which is how you allow one service and block another
        to the same host. These are the ports most often seen in Packet Tracer labs.
      </P>
      <DataTable
        head={["Service", "Protocol", "Port", "Use"]}
        rows={[
          ["HTTP", "TCP", "80", "Traditional unencrypted web traffic"],
          ["HTTPS", "TCP", "443", "Encrypted web traffic"],
          ["DNS", "UDP and sometimes TCP", "53", "Domain-name queries and related DNS operations"],
          ["FTP control", "TCP", "21", "FTP control connection"],
          ["SSH", "TCP", "22", "Secure remote command-line access"],
          ["Telnet", "TCP", "23", "Unencrypted remote command-line access"],
          ["SMTP", "TCP", "25", "Mail transfer between servers"],
          ["POP3", "TCP", "110", "Mail retrieval"],
          ["IMAP", "TCP", "143", "Mail access and synchronization"],
          ["DHCP server/client", "UDP", "67/68", "Automatic IPv4 configuration"],
        ]}
      />
      <Callout kind="key" title="Reading eq">
        In an extended ACL, <code>eq</code> means &lsquo;equal to&rsquo; a specified port. For example
        <code>eq 443</code> matches destination port 443 when placed after the destination address. The port
        number must be interpreted in relation to the protocol: TCP port 443 and UDP port 443 are not the same
        service endpoint.
      </Callout>
    </>
  );
}

/* ========================= 8. DIRECTION ========================= */
export function Direction() {
  return (
    <>
      <P>
        An ACL is attached to an <strong>interface</strong> and a <strong>direction</strong>. The direction is
        considered from the perspective of the router interface.
      </P>
      <DataTable
        head={["Direction", "Meaning", "Question to ask"]}
        rows={[
          [
            <strong key="i">Inbound (in)</strong>,
            "The packet is checked as it enters the router through that interface.",
            "Is this traffic allowed to enter the router from this network?",
          ],
          [
            <strong key="o">Outbound (out)</strong>,
            "The packet is checked before it leaves the router through that interface.",
            "Is this traffic allowed to leave the router toward this network?",
          ],
        ]}
      />
      <DirectionVisual />
      <P>
        A packet can be filtered inbound on one router interface or outbound on another. The best choice depends
        on where the packet enters, where it exits and what policy is required. An ACL applied to the wrong
        interface or direction may not filter the traffic you intended.
      </P>
      <CodeBlock
        title="Interface command format"
        code={`interface gigabitEthernet 0/0
 ip access-group 10 in
!
interface gigabitEthernet 0/1
 ip access-group 101 out`}
      />
    </>
  );
}

/* ========================= 9. PROCESS ========================= */
export function ConfigurationProcess() {
  return (
    <>
      <P>
        Follow this sequence every time. It is the difference between an ACL that works first time and an
        afternoon of troubleshooting.
      </P>
      <Numbered
        items={[
          <>
            <strong>Understand the requirement.</strong> Identify which source, destination, protocol and service
            should be permitted or denied.
          </>,
          <>
            <strong>Draw or inspect the topology.</strong> Identify the router interface through which the traffic
            enters or exits.
          </>,
          <>
            <strong>Choose a standard or extended ACL.</strong> Use standard when source-only filtering is enough;
            use extended for destination, protocol or port filtering.
          </>,
          <>
            <strong>Write the rules in the correct order.</strong> Put specific rules before broader rules because
            the first match wins.
          </>,
          <strong>Create the ACL in global configuration mode.</strong>,
          <strong>Apply the ACL to the correct interface using ip access-group ACL-NAME-OR-NUMBER in|out.</strong>,
          <strong>Verify the configuration and test both permitted and denied traffic.</strong>,
          <strong>Save the configuration after testing with copy running-config startup-config.</strong>,
        ]}
      />
      <Callout kind="warn" title="Two classic mistakes">
        A correctly written ACL that is <strong>not applied to an interface</strong> does not filter interface
        traffic. Likewise, an ACL applied to an <strong>incorrect interface or direction</strong> may not produce
        the expected result.
      </Callout>
    </>
  );
}
