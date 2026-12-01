import { WeddingPage } from "@/components/WeddingPage";
import type { InvitationRecord } from "@/lib/db";

const PUBLIC_INVITATION: InvitationRecord = {
  id: 0,
  code: "",
  guest_name: "",
  salutation: "Trân trọng kính mời",
  side: "both",
  note: "",
  created_at: "",
};

export default function Home() {
  return <WeddingPage invitation={PUBLIC_INVITATION} />;
}
