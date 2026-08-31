import Header from "@/components/Header";
import Sidebar from "@/components/Sidebar";
import NewLinkForm from "@/components/NewLinkForm";

export default function NewLinkPage() {
  return (
    <div className="flex flex-1 flex-col bg-[var(--bg)]">
      <Header />
      <div className="flex flex-1 overflow-hidden">
        <Sidebar />
        <section className="flex-1 overflow-y-auto px-6 pt-10 pb-10">
          <h2 className="mb-8 text-xl font-semibold text-[var(--text)]">
            새 링크 등록
          </h2>
          <div className="max-w-xl rounded-lg border border-[var(--border)] bg-[var(--bg-card)] p-6">
            <NewLinkForm />
          </div>
        </section>
      </div>
    </div>
  );
}
