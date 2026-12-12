import { QrCodeType, qrContentBuilders } from "./qrCodesApi";

export interface ParsedQrFields {
  url: string;
  text: string;
  wifiSsid: string;
  wifiPassword: string;
  wifiEncryption: "WPA" | "WEP" | "nopass";
  wifiHidden: boolean;
  vcardFirst: string;
  vcardLast: string;
  vcardPhone: string;
  vcardEmail: string;
  vcardCompany: string;
  vcardTitle: string;
  vcardWeb: string;
  waPhone: string;
  waMessage: string;
  mailTo: string;
  mailSubject: string;
  mailBody: string;
  phoneNumber: string;
  smsPhone: string;
  smsMessage: string;
}

export const defaultQrFields: ParsedQrFields = {
  url: "https://",
  text: "",
  wifiSsid: "",
  wifiPassword: "",
  wifiEncryption: "WPA",
  wifiHidden: false,
  vcardFirst: "",
  vcardLast: "",
  vcardPhone: "",
  vcardEmail: "",
  vcardCompany: "",
  vcardTitle: "",
  vcardWeb: "",
  waPhone: "",
  waMessage: "",
  mailTo: "",
  mailSubject: "",
  mailBody: "",
  phoneNumber: "",
  smsPhone: "",
  smsMessage: "",
};

export function parseQrContent(
  type: QrCodeType,
  content: string = "",
  destinationUrl?: string | null
): ParsedQrFields {
  const fields: ParsedQrFields = { ...defaultQrFields };
  const raw = (content || "").trim();
  const dest = (destinationUrl || "").trim();

  try {
    switch (type) {
      case "URL": {
        fields.url = dest || raw || "https://";
        break;
      }

      case "TEXT": {
        fields.text = raw;
        break;
      }

      case "WIFI": {
        // WIFI:T:WPA;S:MySSID;P:MyPassword;H:true;;
        const tMatch = raw.match(/T:(WPA|WEP|nopass);?/i);
        if (tMatch) {
          fields.wifiEncryption = tMatch[1].toUpperCase() === "NOPASS" ? "nopass" : (tMatch[1].toUpperCase() as "WPA" | "WEP");
        }
        const sMatch = raw.match(/S:([^;]*);?/);
        if (sMatch) fields.wifiSsid = sMatch[1];

        const pMatch = raw.match(/P:([^;]*);?/);
        if (pMatch) fields.wifiPassword = pMatch[1];

        const hMatch = raw.match(/H:(true|false);?/i);
        if (hMatch) fields.wifiHidden = hMatch[1].toLowerCase() === "true";
        break;
      }

      case "VCARD": {
        const lines = raw.split(/\r?\n/);
        for (const line of lines) {
          const trimmed = line.trim();
          if (trimmed.startsWith("N:")) {
            const parts = trimmed.substring(2).split(";");
            fields.vcardLast = parts[0] || "";
            fields.vcardFirst = parts[1] || "";
          } else if (trimmed.startsWith("FN:") && (!fields.vcardFirst && !fields.vcardLast)) {
            const parts = trimmed.substring(3).trim().split(" ");
            fields.vcardFirst = parts[0] || "";
            fields.vcardLast = parts.slice(1).join(" ") || "";
          } else if (trimmed.startsWith("ORG:")) {
            fields.vcardCompany = trimmed.substring(4);
          } else if (trimmed.startsWith("TITLE:")) {
            fields.vcardTitle = trimmed.substring(6);
          } else if (/^TEL[;:].*/i.test(trimmed)) {
            const colonIdx = trimmed.indexOf(":");
            if (colonIdx !== -1) fields.vcardPhone = trimmed.substring(colonIdx + 1);
          } else if (/^EMAIL[;:].*/i.test(trimmed)) {
            const colonIdx = trimmed.indexOf(":");
            if (colonIdx !== -1) fields.vcardEmail = trimmed.substring(colonIdx + 1);
          } else if (/^URL[;:].*/i.test(trimmed)) {
            const colonIdx = trimmed.indexOf(":");
            if (colonIdx !== -1) fields.vcardWeb = trimmed.substring(colonIdx + 1);
          }
        }
        break;
      }

      case "WHATSAPP": {
        // https://wa.me/22900000000?text=Hello
        if (raw.includes("wa.me/")) {
          const afterWa = raw.split("wa.me/")[1] || "";
          const [phonePart, queryPart] = afterWa.split("?");
          fields.waPhone = phonePart ? `+${phonePart.replace(/\+/g, "")}` : "";
          if (queryPart) {
            const searchParams = new URLSearchParams(queryPart);
            fields.waMessage = searchParams.get("text") || "";
          }
        } else if (raw.includes("whatsapp.com/send")) {
          const queryPart = raw.split("?")[1] || "";
          const searchParams = new URLSearchParams(queryPart);
          const ph = searchParams.get("phone") || "";
          fields.waPhone = ph ? (ph.startsWith("+") ? ph : `+${ph}`) : "";
          fields.waMessage = searchParams.get("text") || "";
        } else {
          fields.waPhone = raw;
        }
        break;
      }

      case "EMAIL": {
        // mailto:test@example.com?subject=Subj&body=Body
        if (raw.toLowerCase().startsWith("mailto:")) {
          const withoutScheme = raw.substring(7);
          const [emailPart, queryPart] = withoutScheme.split("?");
          fields.mailTo = decodeURIComponent(emailPart || "");
          if (queryPart) {
            const searchParams = new URLSearchParams(queryPart);
            fields.mailSubject = searchParams.get("subject") || "";
            fields.mailBody = searchParams.get("body") || "";
          }
        } else {
          fields.mailTo = raw;
        }
        break;
      }

      case "PHONE": {
        // tel:+22997000000
        if (raw.toLowerCase().startsWith("tel:")) {
          fields.phoneNumber = raw.substring(4);
        } else {
          fields.phoneNumber = raw;
        }
        break;
      }

      case "SMS": {
        // smsto:+22997000000:Message
        if (raw.toLowerCase().startsWith("smsto:")) {
          const withoutScheme = raw.substring(6);
          const firstColon = withoutScheme.indexOf(":");
          if (firstColon !== -1) {
            fields.smsPhone = withoutScheme.substring(0, firstColon);
            fields.smsMessage = withoutScheme.substring(firstColon + 1);
          } else {
            fields.smsPhone = withoutScheme;
          }
        } else if (raw.toLowerCase().startsWith("sms:")) {
          const withoutScheme = raw.substring(4);
          const [phonePart, queryPart] = withoutScheme.split("?");
          fields.smsPhone = phonePart || "";
          if (queryPart) {
            const searchParams = new URLSearchParams(queryPart);
            fields.smsMessage = searchParams.get("body") || "";
          }
        } else {
          fields.smsPhone = raw;
        }
        break;
      }
    }
  } catch (err) {
    console.warn("Failed to parse QR code content:", err);
  }

  return fields;
}

export function buildQrContent(type: QrCodeType, fields: ParsedQrFields): string {
  switch (type) {
    case "URL":
      return fields.url.trim().startsWith("http") ? fields.url.trim() : `https://${fields.url.trim()}`;
    case "TEXT":
      return fields.text.trim();
    case "WIFI":
      return qrContentBuilders.wifi({
        ssid: fields.wifiSsid.trim(),
        password: fields.wifiPassword,
        encryption: fields.wifiEncryption,
        hidden: fields.wifiHidden,
      });
    case "VCARD":
      return qrContentBuilders.vcard({
        firstName: fields.vcardFirst.trim(),
        lastName: fields.vcardLast.trim(),
        phone: fields.vcardPhone.trim(),
        email: fields.vcardEmail.trim(),
        company: fields.vcardCompany.trim(),
        jobTitle: fields.vcardTitle.trim(),
        website: fields.vcardWeb.trim(),
      });
    case "WHATSAPP":
      return qrContentBuilders.whatsapp({
        phone: fields.waPhone.trim(),
        message: fields.waMessage,
      });
    case "EMAIL":
      return qrContentBuilders.email({
        email: fields.mailTo.trim(),
        subject: fields.mailSubject,
        body: fields.mailBody,
      });
    case "PHONE":
      return qrContentBuilders.phone(fields.phoneNumber.trim());
    case "SMS":
      return qrContentBuilders.sms({
        phone: fields.smsPhone.trim(),
        message: fields.smsMessage,
      });
    default:
      return fields.url.trim() || fields.text.trim();
  }
}
