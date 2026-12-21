---
description: "Scan serials, part numbers and MACs from labels with your phone's camera in Zom's HaRM, and print QR labels that open the device."
---

# Scanning and labels

Read serial numbers, part numbers and MAC addresses from labels with your phone's camera instead of typing them, and print QR stickers that open a device in HaRM.

## Scanning a field

Fields like **Serial number**, **Part number**, **Model**, **MAC address** and **Asset tag** have a camera button. Point it at the label: barcodes and QR codes are read on the phone, and printed text is read too. Tap the value you want.

## Scanning a whole label

**Scan label** at the top of the device and part forms reads everything on a label and lets you send each value to the right field. Labelled values (S/N:, P/N:, MAC) are matched for you.

## Starting from a label

**+ New** has:

- **New part from label** and **New device from label**: the form opens with the camera ready.
- **Scan a HaRM label (open device)**: opens the device a QR sticker belongs to.
- **Scan text or barcode (copy it)**: reads anything and copies it.

<div class="phone-shots">

![The + New menu on a phone](/img/harm/phone-new-menu.webp)
![A part form with camera buttons](/img/harm/phone-part-form.webp)
![The label scanner](/img/harm/phone-scanner.webp)

</div>

**Live camera** reads barcodes as you point; **Take or choose photo** works when the live camera can't (older phones, or the camera permission was refused).

The camera needs HTTPS, so set your phone up first: [Phones and tablets](./phones-and-tablets). Photos are never stored.

On the HaRM computer, installing `zbar` and `tesseract` adds server-side barcode and text reading for photos the phone can't read itself.

## QR labels

Print stickers with a QR code that opens the device in HaRM, its name in bold, and one or two lines of facts (make and model, then its main address or serial). Use **⋯ > Print label…** on a device, or **Export & share > QR labels** for many at once.

HaRM asks for the size of your labels, and remembers it:

| Size | Good for | On the label |
|---|---|---|
| **62 × 29 mm roll** | Brother DK-11209 and similar label printers | QR code, name and two lines |
| **2 × 1 in roll** | Dymo, Zebra and similar | QR code, name and two lines, a little smaller |
| **1 × 1 in roll** | Small spaces: SFP modules, mini PCs | QR code and the name only |
| **Full sheet** | A4 or Letter sheets of labels, or plain paper | Two across, as many as fit |

Roll sizes print one label per page, so pick your label printer in the print dialog. Labels are always printed light, whatever look HaRM uses on screen, and the QR code is at least 15 mm wide so phones read it easily. New in version 0.3.2.

## Related

- [AI Assist](./ai-assist): a whole shelf from photos
- [Export and share](./export-and-share): labels for many devices at once
- [Phones and tablets](./phones-and-tablets): the camera needs HTTPS
