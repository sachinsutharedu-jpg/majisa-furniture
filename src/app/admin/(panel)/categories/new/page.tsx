import { CategoryForm } from "@/components/admin/forms";

export const metadata = { title: "New category" };

export default function NewCategory() {
  return (
    <div>
      <h1 className="mb-6 font-serif text-3xl font-bold text-wood-dark">New category</h1>
      <CategoryForm />
    </div>
  );
}
