import Header from "@/components/Header";
import Sidebar from "@/components/Sidebar";
import NewLinkForm from "@/components/NewLinkForm";

export default function NewLinkPage() {
  return (
    <div className="flex flex-1 flex-col bg-zinc-50 dark:bg-black">
      <Header />
      <div className="flex flex-1 overflow-hidden">
        <Sidebar />
        <section className="flex-1 overflow-y-auto p-6">
          <h2 className="mb-6 text-lg font-semibold text-zinc-900 dark:text-zinc-50">
            새 링크 등록
          </h2>
          <NewLinkForm />
        </section>
      </div>
    </div>
  );
}
