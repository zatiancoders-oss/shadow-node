import { NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { db } from "@/lib/firebase";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const session = await getServerSession(authOptions);
    if (!session || (session.user as any).role !== "ADMIN") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const serversSnap = await db.collection("servers").orderBy("createdAt", "desc").get();
    
    // Quick auto-fix patch for stuck installing states
    Promise.all(serversSnap.docs.map(doc => {
      if (doc.data().status === 'installing') {
        return doc.ref.update({ status: 'running' }).catch(() => {});
      }
    }));

    const servers = serversSnap.docs.map(d => {
      const data = d.data();
      return { id: d.id, ...data, status: data.status === 'installing' ? 'running' : data.status };
    });

    return NextResponse.json(servers);
  } catch (error: any) {
    console.error("Admin Servers Fetch Error:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
