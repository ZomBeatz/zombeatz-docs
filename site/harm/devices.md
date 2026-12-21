---
description: "Adding and managing devices in Zom's HaRM: status, the device page and its tabs, the main address, cloning, labels and deleting."
---

# Devices

A device is anything with its own identity: a server, switch, NAS, router, UPS, PC, phone, tablet, even a virtual machine.

## Adding a device

Use **Devices > Add device**, **+ New > Device**, or click an empty U in a rack. Only the name is required. The form shows the basics first; **More details** opens the rest (system, purchase and warranty, values, tags).

Faster ways: [Import specs](./import-specs) fills in hardware from the machine itself, [Discover](./discover) brings in what's on your network, and [Scanning](./scanning-and-labels) reads serials from labels.

## The devices list

![The devices list](/img/harm/devices.webp)

- The line at the top totals what you're looking at: devices, cores, memory, raw storage, open issues.
- **Online** says **Online** or **Offline** for each device HaRM checks (see [Status](./status)); it's empty for one it doesn't check. The same column is on the VMs list, a host's VMs tab, a rack's list and a room's loose devices.
- Filter by text and status; **Filters** adds type, location, holder, hooked up, and physical or virtual.
- **Hardware columns** adds cores, memory and storage.
- Change a device's status right in the list.

**Status** is one of Active, Standby, Testing, Spare, In Repair, Broken, Retired or Sold. **Hooked up** says whether it's cabled and powered.

## The device page

![A device page](/img/harm/device.webp)

The top row is a summary: whether it's **Online** or **Offline** (tap to check again), where it is, its cluster, its **main address** (tap to copy, or open the list of all its addresses), the management page, up to three logins to open in one tap, and open tasks.

The tabs:

- **Overview:** notes and tasks, then details, location and purchase.
- **VMs** (hosts only): the virtual machines and containers it runs. See [Virtual machines and clusters](./virtual-and-clusters).
- **Hardware:** processors, memory, storage and drive bays, all installed parts, and expansion slots. See [Parts and storage](./parts-and-storage).
- **Network:** interfaces, services, and cables. See [Networks and cables](./networks).
- **Logins:** see [Logins](./logins).
- **Actions:** its one-click commands, and whether each of its addresses answers. See [Actions](./actions) and [Status](./status).

A **Finish setting up** box lists what's missing (serial, where it lives, CPU and memory, drives, network, a login) with a button for each; hide it when you don't need it.

::: tip On a phone
The device page fits the screen, with its tabs in a row you can swipe. The **Network** tab is handy at the rack: every port, its address and MAC.

<div class="phone-shots">

![A device on a phone](/img/harm/phone-device.webp)
![A device's network ports on a phone](/img/harm/phone-device-network.webp)

</div>
:::

## The main address

When a device has several IPs (the operating system and an iDRAC, for example), HaRM uses its **main address** for the summary, quick links, logins and lists. Management ports (iDRAC, iLO, IPMI, or interfaces named like "mgmt") are never picked automatically.

![All of a device's addresses](/img/harm/device-ip-menu.webp)

To choose, tap the address in the summary and pick **Main** next to the right one, or tick **Main address for this device** on the interface.

## More actions

The **⋯** button holds the less common actions: **Import specs…**, **Check if it’s online**, **Wake up (Wake-on-LAN)** (when it has a MAC address), **New action…**, **Add note or task**, **Export / PDF / sell sheet**, **Print label…**, **Clone…** (a new device like this one, with the next number: *R515 #2* becomes *R515 #3*) and **Delete**.

![The ⋯ menu](/img/harm/device-menu.webp)

Deleting a device removes its interfaces, services, slots and cables, and its virtual machines stay (just without a host). If it has parts inside, HaRM asks: **parts to Components** (where the device was), or **delete it and its parts** (for a device that was added by mistake or is gone for good).

## Related

- [Places and racks](./places-and-racks): putting a device in a rack
- [Import specs](./import-specs): filling in its hardware without typing
- [Logins](./logins): its passwords and one-tap open
- [Notes and tasks](./notes-and-tasks): its history and to-dos
