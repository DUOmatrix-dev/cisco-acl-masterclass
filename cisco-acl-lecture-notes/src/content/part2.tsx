import { Bullets, Callout, CodeBlock, DataTable, Icon, Numbered, P, Quiz } from "@/components/ui";
import { Lab1Topology, Lab2Topology } from "@/components/visuals";

/* ========================= 10. LAB 1 ========================= */
export function Lab1() {
  return (
    <>
      <h3 className="text-[17px] font-bold text-slate-900 dark:text-white">10.1 Lab objective</h3>
      <P>
        Configure a standard ACL so that users in LAN A (<code>192.168.10.0/24</code>) cannot reach LAN B (
        <code>192.168.20.0/24</code>), while users in LAN C (<code>192.168.30.0/24</code>) can still reach LAN B.
        This lab demonstrates source-based filtering.
      </P>

      <h3 className="mt-8 text-[17px] font-bold text-slate-900 dark:text-white">10.2 Topology and addressing</h3>
      <Lab1Topology />
      <DataTable
        head={["Device / interface", "IP address", "Subnet mask", "Gateway"]}
        rows={[
          ["PC-A (LAN A)", "192.168.10.10", "255.255.255.0", "192.168.10.1"],
          ["PC-B (LAN B)", "192.168.20.10", "255.255.255.0", "192.168.20.1"],
          ["PC-C (LAN C)", "192.168.30.10", "255.255.255.0", "192.168.30.1"],
          ["R1 G0/0 (LAN A)", "192.168.10.1", "255.255.255.0", "—"],
          ["R1 G0/1 (LAN B)", "192.168.20.1", "255.255.255.0", "—"],
          ["R1 G0/2 (LAN C)", "192.168.30.1", "255.255.255.0", "—"],
        ]}
      />
      <Callout kind="info" title="Build note">
        Use one router (R1), three switches and three PCs. Connect each PC to its switch and each switch to a
        separate R1 GigabitEthernet interface. If your Packet Tracer router uses different interface names or has
        fewer ports, select a router with suitable interfaces or adapt the interface names.
      </Callout>

      <h3 className="mt-8 text-[17px] font-bold text-slate-900 dark:text-white">10.3 Configure the PCs</h3>
      <P>
        On each PC, open <strong>Desktop → IP Configuration</strong> and enter the IP address, subnet mask and
        default gateway shown in the table. Ensure each PC is connected to the correct LAN.
      </P>

      <h3 className="mt-8 text-[17px] font-bold text-slate-900 dark:text-white">10.4 Configure router interfaces</h3>
      <CodeBlock
        code={`enable
configure terminal
hostname R1

interface gigabitEthernet 0/0
 ip address 192.168.10.1 255.255.255.0
 no shutdown
 exit

interface gigabitEthernet 0/1
 ip address 192.168.20.1 255.255.255.0
 no shutdown
 exit

interface gigabitEthernet 0/2
 ip address 192.168.30.1 255.255.255.0
 no shutdown
 exit

end
show ip interface brief`}
      />
      <Callout kind="tip" title="What good looks like">
        The three interfaces should show an IP address and an <code>up/up</code> status once the physical
        connections are correct. If an interface is administratively down, use <code>no shutdown</code> in its
        interface configuration mode.
      </Callout>

      <h3 className="mt-8 text-[17px] font-bold text-slate-900 dark:text-white">10.5 Test before applying the ACL</h3>
      <P>
        From PC-A, PC-B and PC-C, open <strong>Desktop → Command Prompt</strong> and ping the other PCs. With
        correct addressing and cabling, the three LANs should be able to communicate through R1 before filtering
        is applied.
      </P>

      <h3 className="mt-8 text-[17px] font-bold text-slate-900 dark:text-white">10.6 Create and apply the standard ACL</h3>
      <P>
        We want to block source network <code>192.168.10.0/24</code> from reaching LAN B. A standard ACL checks
        only the source, so apply it <strong>outbound</strong> on R1&rsquo;s interface toward LAN B. This limits the
        effect to traffic leaving toward LAN B.
      </P>
      <CodeBlock
        code={`R1# configure terminal
R1(config)# access-list 10 deny 192.168.10.0 0.0.0.255
R1(config)# access-list 10 permit any
R1(config)# interface gigabitEthernet 0/1
R1(config-if)# ip access-group 10 out
R1(config-if)# end
R1# show access-lists
R1# show ip interface gigabitEthernet 0/1`}
      />
      <Callout kind="key" title="Why is permit any included?">
        ACLs end with an implicit deny. Without <code>permit any</code>, the ACL would also block LAN C and every
        other source that is not explicitly permitted. The explicit <code>permit any</code> allows all other
        sources to reach LAN B.
      </Callout>

      <h3 className="mt-8 text-[17px] font-bold text-slate-900 dark:text-white">10.7 Expected test results</h3>
      <DataTable
        head={["Test", "Expected result", "Reason"]}
        rows={[
          [
            "PC-A ping PC-B",
            <span key="a" className="font-semibold text-rose-600 dark:text-rose-400">Fail</span>,
            "PC-A belongs to the denied source network and traffic is filtered outbound toward LAN B.",
          ],
          [
            "PC-C ping PC-B",
            <span key="b" className="font-semibold text-emerald-600 dark:text-emerald-400">Succeed</span>,
            "PC-C does not match the deny entry and matches permit any.",
          ],
          [
            "PC-A ping PC-C",
            <span key="c" className="font-semibold text-emerald-600 dark:text-emerald-400">Succeed</span>,
            "The ACL is applied only outbound on the interface toward LAN B.",
          ],
          [
            "PC-B ping PC-A",
            <span key="d">Usually succeeds in this lab</span>,
            "The ACL filters traffic leaving toward LAN B, not traffic leaving toward LAN A.",
          ],
        ]}
      />
      <Callout kind="info" title="Ping quirks in Packet Tracer">
        Ping results can be affected by Packet Tracer timing and ICMP behaviour. Repeat a ping if the first packet
        times out while ARP entries are being learned. The important check is whether the policy consistently
        blocks PC-A&rsquo;s traffic to LAN B while permitting PC-C&rsquo;s traffic to LAN B.
      </Callout>

      <h3 className="mt-8 text-[17px] font-bold text-slate-900 dark:text-white">10.8 Remove the ACL</h3>
      <CodeBlock
        code={`configure terminal
interface gigabitEthernet 0/1
 no ip access-group 10 out
 exit
no access-list 10
end`}
      />
      <P>
        Removing the interface binding stops the ACL from filtering on that interface. The
        <code>no access-list</code> command then deletes the numbered ACL from the router configuration.
      </P>
    </>
  );
}

/* ========================= 11. LAB 2 ========================= */
export function Lab2() {
  return (
    <>
      <h3 className="text-[17px] font-bold text-slate-900 dark:text-white">11.1 Lab objective</h3>
      <P>
        Allow clients in LAN A (<code>192.168.10.0/24</code>) to access a web server in LAN B (
        <code>192.168.20.10</code>) using HTTP, but block Telnet access from LAN A to that server. Other traffic
        from LAN A to LAN B should be denied in this focused lab policy. We will also permit ICMP so students can
        test reachability with ping.
      </P>

      <h3 className="mt-8 text-[17px] font-bold text-slate-900 dark:text-white">11.2 Addressing plan</h3>
      <Lab2Topology />
      <DataTable
        head={["Device / interface", "IP address", "Subnet mask", "Gateway"]}
        rows={[
          ["Client PC", "192.168.10.10", "255.255.255.0", "192.168.10.1"],
          ["Web Server", "192.168.20.10", "255.255.255.0", "192.168.20.1"],
          ["R1 G0/0", "192.168.10.1", "255.255.255.0", "—"],
          ["R1 G0/1", "192.168.20.1", "255.255.255.0", "—"],
        ]}
      />
      <P>
        Build the topology with one router, two switches, one PC and one Server. Connect the PC and server to
        their respective switches and connect the switches to R1.
      </P>

      <h3 className="mt-8 text-[17px] font-bold text-slate-900 dark:text-white">11.3 Configure the router and end devices</h3>
      <CodeBlock
        code={`enable
configure terminal
hostname R1

interface gigabitEthernet 0/0
 ip address 192.168.10.1 255.255.255.0
 no shutdown
 exit

interface gigabitEthernet 0/1
 ip address 192.168.20.1 255.255.255.0
 no shutdown
 exit
end`}
      />
      <P>
        Set the PC address to <code>192.168.10.10/24</code> with gateway <code>192.168.10.1</code>. Set the Server
        address to <code>192.168.20.10/24</code> with gateway <code>192.168.20.1</code>. On the Server, open{" "}
        <strong>Services → HTTP</strong> and ensure HTTP is On. For a Telnet demonstration, use a Packet Tracer
        router or switch as a reachable Telnet target, or use a server/device that supports the required service.
      </P>

      <h3 className="mt-8 text-[17px] font-bold text-slate-900 dark:text-white">11.4 Configure a named extended ACL</h3>
      <CodeBlock
        code={`R1# configure terminal
R1(config)# ip access-list extended CLIENT_WEB_POLICY
R1(config-ext-nacl)# permit tcp 192.168.10.0 0.0.0.255 host 192.168.20.10 eq 80
R1(config-ext-nacl)# deny tcp 192.168.10.0 0.0.0.255 host 192.168.20.10 eq 23
R1(config-ext-nacl)# permit icmp 192.168.10.0 0.0.0.255 host 192.168.20.10
R1(config-ext-nacl)# deny ip 192.168.10.0 0.0.0.255 192.168.20.0 0.0.0.255
R1(config-ext-nacl)# permit ip any any
R1(config-ext-nacl)# exit
R1(config)# interface gigabitEthernet 0/0
R1(config-if)# ip access-group CLIENT_WEB_POLICY in
R1(config-if)# end`}
      />

      <h4 className="mt-6 text-[15px] font-bold text-slate-900 dark:text-white">Explanation of the entries</h4>
      <Bullets
        items={[
          "Line 1 permits TCP traffic from LAN A to the server on destination port 80 (HTTP).",
          "Line 2 denies TCP traffic from LAN A to the server on destination port 23 (Telnet). It is placed after the HTTP permit; the two entries match different destination ports.",
          "Line 3 permits ICMP from LAN A to the server so that ping testing is possible.",
          "Line 4 denies other IP traffic from LAN A to the entire LAN B subnet.",
          "Line 5 permits all other IP traffic that does not match the previous rules. This prevents the implicit deny from blocking unrelated traffic passing through this interface.",
        ]}
      />
      <Callout kind="info" title="Why inbound on G0/0?">
        The ACL is applied <strong>inbound</strong> on G0/0 because traffic from the client LAN <em>enters</em> R1
        through that interface. The ACL is extended, so it can identify both source and destination and the TCP port.
      </Callout>

      <h3 className="mt-8 text-[17px] font-bold text-slate-900 dark:text-white">11.5 Test the policy</h3>
      <Numbered
        items={[
          <>
            From the PC, open <strong>Web Browser</strong> and browse to <code>http://192.168.20.10</code>. The
            server&rsquo;s HTTP page should load if HTTP is enabled.
          </>,
          <>
            Ping <code>192.168.20.10</code>. The ping should succeed because ICMP was explicitly permitted.
          </>,
          <>
            A Telnet attempt to the server on TCP port 23 should be denied by the ACL. Packet Tracer&rsquo;s server
            service support varies; if the server does not provide Telnet, test the rule with a supported
            Telnet-capable network device or use Simulation Mode to inspect the matching traffic.
          </>,
          <>
            Use <code>show access-lists</code> to inspect hit counters. A counter increasing beside a rule indicates
            that packets have matched that entry.
          </>,
        ]}
      />

      <Quiz
        q="In Lab 2, why is the ACL applied inbound on G0/0 rather than outbound on G0/1?"
        options={[
          "Inbound is always faster and is the recommended best practice for every ACL.",
          "Because traffic from the client LAN enters R1 through G0/0, so filtering there stops unwanted traffic early.",
          "Because outbound ACLs cannot use TCP port numbers.",
          "Because the server interface G0/1 does not support extended ACLs.",
        ]}
        answer={1}
        explanation="G0/0 is the interface the client LAN traffic enters through. Applying the extended ACL inbound there filters the traffic close to its source. Extended ACLs work in both directions — option C is false."
      />
    </>
  );
}

/* ========================= 12. LAB 3 ========================= */
export function Lab3() {
  return (
    <>
      <P>
        This shorter exercise reinforces named ACL syntax. The task is to prevent a single workstation,{" "}
        <code>192.168.30.25</code>, from reaching a protected network through the router while allowing other
        sources.
      </P>
      <CodeBlock
        code={`enable
configure terminal
ip access-list standard BLOCK_ONE_PC
 deny host 192.168.30.25
 permit any
exit

interface gigabitEthernet 0/1
 ip access-group BLOCK_ONE_PC out
end

show access-lists
show running-config`}
      />
      <Callout kind="info" title="Adapt to your topology">
        The interface and direction shown are examples. Select the egress interface that leads toward the
        protected network in your own topology. The <code>host</code> keyword matches exactly one IPv4 address.
      </Callout>
    </>
  );
}

/* ========================= 13. VERIFY ========================= */
export function Verify() {
  return (
    <>
      <P>These commands are your evidence. Run them after every change and keep the output for your lab report.</P>
      <DataTable
        head={["Command", "Purpose"]}
        rows={[
          [<code key="1">show access-lists</code>, "Displays ACLs and, where supported, match counters."],
          [<code key="2">show ip access-lists</code>, "Displays configured IPv4 ACLs."],
          [<code key="3">show running-config</code>, "Displays the active configuration, including ACLs and interface bindings."],
          [<code key="4">show ip interface brief</code>, "Checks interface IP addresses and operational status."],
          [<code key="5">show ip interface g0/0</code>, "Shows interface details, including inbound/outbound access lists."],
          [<code key="6">show interfaces</code>, "Displays interface status and counters."],
          [<code key="7">ping address</code>, "Tests IP reachability using ICMP."],
          [<code key="8">traceroute address</code>, "Helps identify the Layer 3 path toward a destination."],
        ]}
      />
      <Callout kind="warn" title="Packet Tracer variations">
        Packet Tracer support varies by router model and IOS image. If a command is not accepted, use the
        context-sensitive help command <code>?</code> or check the device&rsquo;s supported commands.
      </Callout>
    </>
  );
}

/* ========================= 14. EDITING ========================= */
export function Editing() {
  return (
    <>
      <P>
        Named ACLs can be edited by entering the ACL configuration mode. Many Cisco IOS versions support{" "}
        <strong>sequence numbers</strong>, which allow individual entries to be inserted or removed without
        deleting the whole ACL.
      </P>
      <CodeBlock
        title="Sequence-number editing"
        code={`configure terminal
ip access-list extended CLIENT_WEB_POLICY
 15 permit tcp 192.168.10.0 0.0.0.255 host 192.168.20.10 eq 443
 no 20
exit`}
      />
      <P>
        The example illustrates sequence-number editing; the actual sequence numbers depend on the entries in your
        ACL. Check <code>show access-lists</code> before editing. Some Packet Tracer IOS images implement only a
        subset of sequence-number features.
      </P>
      <Callout kind="warn" title="Replacing a numbered ACL">
        For a numbered ACL, a simple way to replace it in a small lab is to remove the interface binding, delete
        the ACL, recreate it in the correct order, and reapply it. Be careful on production networks: deleting
        or replacing an ACL can briefly change network access.
      </Callout>
    </>
  );
}

/* ========================= 15. TROUBLESHOOTING ========================= */
export function Troubleshooting() {
  return (
    <>
      <DataTable
        head={["Problem", "Likely cause", "What to check or do"]}
        rows={[
          ["All traffic is blocked", "No matching permit rule; implicit deny is dropping traffic.", "Add the required permit entries before the end of the ACL."],
          ["Traffic that should be blocked is allowed", "ACL is not applied, wrong direction/interface, or an earlier permit matches.", "Check show ip interface and show access-lists; review rule order."],
          ["A permitted service does not work", "Wrong protocol/port, server service is off, or another network issue exists.", "Check TCP vs UDP, destination port, server service, addressing and gateway."],
          ["One PC cannot reach any network", "Incorrect IP settings or a broad deny rule.", "Check IP address, mask, gateway and ACL entries."],
          ["ACL appears correct but has no effect", "ACL was created but not attached to an interface.", "Use ip access-group ACL in|out on the intended interface."],
          ["Only some pings fail", "ICMP not permitted, routing/ARP not ready, or return traffic is filtered.", "Check both directions, repeat ping, inspect routes and ACL counters."],
          ["Commands are rejected", "Unsupported syntax or different interface naming on the chosen model.", "Use ? for help and adapt the interface/command syntax."],
        ]}
      />
      <Callout kind="key" title="Disciplined troubleshooting sequence">
        Verify cabling and link lights → verify host IP settings → ping the default gateway → verify router interface
        status → verify routing → inspect the ACL → confirm interface and direction → test the specific
        application or protocol.
      </Callout>
    </>
  );
}

/* ========================= 16. BEST PRACTICES ========================= */
export function BestPractices() {
  return (
    <>
      <Bullets
        items={[
          "Write down the security requirement before configuring commands.",
          "Use descriptive names for named ACLs, such as BLOCK_GUEST_TO_FINANCE or ALLOW_WEB_TO_SERVER.",
          "Place more specific rules before general rules because the first match wins.",
          "Remember the implicit deny and explicitly permit legitimate traffic that must continue to pass.",
          "Use extended ACLs when the policy depends on destination, protocol or port.",
          "Apply ACLs in the direction that filters traffic at the intended point in the path.",
          "Avoid unnecessarily broad rules such as permit ip any any unless the policy genuinely requires them.",
          "Document the purpose of each ACL and keep a record of the interface and direction where it is applied.",
          "Test both allowed and denied traffic after every change.",
          "Back up configurations and save validated changes with copy running-config startup-config.",
        ]}
      />
    </>
  );
}

/* ========================= 17. COMPARISON ========================= */
export function Comparison() {
  return (
    <>
      <DataTable
        head={["Feature", "Standard ACL", "Extended ACL"]}
        rows={[
          ["Source IPv4 address", "Yes", "Yes"],
          ["Destination IPv4 address", "No", "Yes"],
          ["IP protocol", "No", "Yes"],
          ["TCP/UDP port", "No", "Yes"],
          ["Typical use", "Filter based on source network/host", "Control specific traffic between sources and destinations"],
          ["Traditional placement", "Closer to destination", "Closer to source"],
        ]}
      />
      <Callout kind="info" title="Placement is a guideline">
        Placement recommendations are common design guidelines, not rigid laws. Always consider the full topology,
        traffic paths and the effect on other services.
      </Callout>
    </>
  );
}

/* ========================= 18. QUESTIONS ========================= */
export function Questions() {
  return (
    <>
      <Numbered
        items={[
          "What is an Access Control List, and what problem does it solve?",
          "Explain the difference between a permit entry and a deny entry.",
          "What is the implicit deny, and why must network administrators remember it?",
          "State three differences between standard and extended IPv4 ACLs.",
          "What does the wildcard mask 0.0.0.255 represent?",
          "Explain the difference between inbound and outbound ACL application.",
          "Why should a specific ACL entry generally appear before a broad entry?",
          "Which ACL type would you use to allow HTTP but deny Telnet to one server? Explain.",
          "What is the purpose of the host and any keywords?",
          "Name four commands that can help verify or troubleshoot an ACL.",
        ]}
      />
      <h3 className="mt-8 text-[17px] font-bold text-slate-900 dark:text-white">Quick self-check</h3>
      <Quiz
        q="What does the wildcard mask 0.0.0.255 mean in an ACL?"
        options={[
          "It is the subnet mask that must be assigned to the interface.",
          "The last octet is ignored and the first three octets must match exactly.",
          "It matches every possible IP address, like the any keyword.",
          "It means the ACL will check only the last 8 bits of the destination address.",
        ]}
        answer={1}
        explanation="0.0.0.255 has zeros in the first three octets (those bits must match) and ones in the last octet (those bits are ignored), which is how a /24 network is matched."
      />
      <Quiz
        q="Which ACL type would you use to allow HTTP but deny Telnet to one server?"
        options={[
          "A standard ACL, because it is faster.",
          "A numbered standard ACL applied outbound.",
          "An extended ACL, because the policy needs a destination server and distinct TCP destination ports.",
          "A standard ACL with the any keyword.",
        ]}
        answer={2}
        explanation="Only an extended ACL can match destination addresses and TCP port numbers, which the policy requires."
      />
      <Quiz
        q="A packet matches no entry in an ACL that contains only a single permit line. What happens?"
        options={[
          "It is permitted because no deny was found.",
          "It is dropped by the implicit deny at the end of the ACL.",
          "It is forwarded and logged as an unknown protocol.",
          "The router asks the source host for permission.",
        ]}
        answer={1}
        explanation="Every ACL ends with an invisible deny any. Traffic that matches no configured entry is dropped."
      />
    </>
  );
}

/* ========================= 19. ASSESSMENT ========================= */
export function Assessment() {
  return (
    <>
      <P>
        Students should complete the following tasks in Cisco Packet Tracer and submit the <code>.pkt</code> file
        together with screenshots of their configurations and test results.
      </P>
      <div className="my-6 space-y-3">
        {[
          "Build a topology containing one router, three LANs and at least one PC in each LAN.",
          "Configure IPv4 addresses, subnet masks and default gateways correctly.",
          "Demonstrate successful communication between the LANs before applying an ACL.",
          "Create a standard ACL that blocks LAN 1 from reaching LAN 2 but permits LAN 3 to reach LAN 2.",
          "Create an extended ACL that permits HTTP from LAN 1 to a specified server and denies Telnet from LAN 1 to that server.",
          "Apply each ACL to the correct interface and direction.",
          "Use show access-lists and end-device tests to prove that the ACLs work.",
          "Explain why the first matching rule and implicit deny matter in your configuration.",
        ].map((t, i) => (
          <div
            key={i}
            className="flex gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-700/60 dark:bg-slate-800/40"
          >
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-emerald-100 text-[13px] font-bold text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300">
              {i + 1}
            </span>
            <p className="text-[14.5px] leading-relaxed text-slate-700 dark:text-slate-200">{t}</p>
          </div>
        ))}
      </div>
      <Callout kind="tip" title="Marking guidance">
        Look for the interface and direction recorded in the student&rsquo;s notes, the hit counters from{" "}
        <code>show access-lists</code>, and a written explanation of the implicit deny. A correct ACL that is
        never applied scores no filtering marks.
      </Callout>
    </>
  );
}

/* ========================= 20. ANSWERS ========================= */
export function Answers() {
  return (
    <>
      <DataTable
        head={["Question", "Suggested answer"]}
        rows={[
          [
            "Q3",
            "The implicit deny is the automatic rejection of packets that do not match any configured ACL entry. It means required traffic must be explicitly permitted.",
          ],
          [
            "Q4",
            "A standard ACL matches source IPv4 addresses only. An extended ACL can match source and destination addresses, protocol and TCP/UDP ports.",
          ],
          ["Q5", "It allows the last octet to vary while the first three octets must match; commonly used to match a /24 network."],
          ["Q6", "Inbound checks packets as they enter an interface; outbound checks packets as they leave an interface."],
          [
            "Q8",
            "Use an extended ACL because the policy needs to match a destination server and distinguish TCP destination ports 80 and 23.",
          ],
        ]}
      />
    </>
  );
}

/* ========================= 21. GLOSSARY ========================= */
export function Glossary() {
  return (
    <>
      <DataTable
        head={["Word / phrase", "Simple explanation"]}
        rows={[
          [<strong key="1">ACL</strong>, "A list of rules that controls which packets are allowed or denied."],
          [<strong key="2">Packet</strong>, "A formatted unit of data carried across a network."],
          [<strong key="3">Router interface</strong>, "A router's connection to a network or another device."],
          [<strong key="4">IPv4</strong>, "A version of Internet Protocol that uses 32-bit addresses."],
          [<strong key="5">TCP</strong>, "A transport protocol that provides reliable, connection-oriented communication."],
          [<strong key="6">UDP</strong>, "A transport protocol that sends datagrams without TCP's connection setup."],
          [<strong key="7">ICMP</strong>, "A protocol used for network control and diagnostic messages, including ping."],
          [<strong key="8">Wildcard mask</strong>, "A value that tells an ACL which address bits must match."],
          [<strong key="9">Port</strong>, "A transport-layer number used to identify a service or application endpoint."],
          [<strong key="10">Packet Tracer</strong>, "Cisco's network simulation and learning environment."],
        ]}
      />
    </>
  );
}

/* ========================= 22. TAKEAWAYS ========================= */
export function Takeaways() {
  return (
    <>
      <div className="my-6 grid gap-3 sm:grid-cols-2">
        {[
          "ACLs filter packets according to ordered rules.",
          "The first matching entry decides whether a packet is permitted or denied.",
          "Every ACL has an implicit deny at the end.",
          "Standard IPv4 ACLs match source addresses; extended ACLs can match source, destination, protocol and ports.",
          "An ACL must be applied to an interface in the correct direction to affect traffic.",
          "Always verify ACLs with show commands and real traffic tests in Packet Tracer.",
        ].map((t, i) => (
          <div
            key={i}
            className="flex items-start gap-3 rounded-xl border border-violet-200 bg-violet-50/60 p-4 dark:border-violet-500/30 dark:bg-violet-500/10"
          >
            <Icon.Check className="mt-0.5 h-5 w-5 shrink-0 text-violet-600 dark:text-violet-300" />
            <p className="text-[14.5px] leading-relaxed text-slate-700 dark:text-slate-100">{t}</p>
          </div>
        ))}
      </div>
      <Callout kind="info" title="Teaching note">
        Router models and Packet Tracer IOS versions may differ slightly. Interface names, supported commands and
        service behaviour can vary. The concepts and configuration logic remain the same; use the device&rsquo;s{" "}
        <code>?</code> help and verify the actual running configuration.
      </Callout>
    </>
  );
}
