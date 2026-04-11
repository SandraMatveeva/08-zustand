
//import { useId } from "react";
import styles from "./NoteForm.module.css";
// import { ErrorMessage, Field, Form, Formik } from "formik";

import { useMutation } from "@tanstack/react-query";
import { createNote } from "@/lib/api";
import type { CreateNoteData } from "@/lib/api";
import { redirect } from "next/navigation";
import { useNoteDraftStore } from "@/lib/store/noteStore";
import { useRouter } from "next/navigation";

// interface NoteFormProps {
//   //onClose: () => void;
//   // onCreate: (data: { title: string; content: string; tag: string }) => void;
// }

export default function NoteForm({ }) {
  //const fieldId = useId();

  // const queryClient = useQueryClient();
  //    const createMutation = useMutation({
  //     mutationFn: createNote,
  //     onSuccess: () => {
  //      queryClient.invalidateQueries({ queryKey: ["notes"] });
  //       onClose();
  //     },
  //   });
  const router = useRouter();
  const { draft, setDraft, clearDraft } = useNoteDraftStore();
  const handleCancel = () => router.push('/notes/filter/all');

  const handleChange = (
    event: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {setDraft({
      ...draft,
      [event.target.name]: event.target.value,
    });
  };
  
  const { mutate } = useMutation({
    mutationFn: createNote,
    onSuccess: () => {
      clearDraft();
      router.push('/notes/filter/all');
    },
  });

  const handleSubmit = async (formData: FormData) => {
    console.log(formData);
    const values = Object.fromEntries(formData) as CreateNoteData;
    mutate(values);

 

    const title = String(formData.get("title") ?? "").trim();
    const content = String(formData.get("content") ?? "").trim();
    const tag = String(formData.get("tag") ?? "Todo").trim();

    if (!title) {
      throw new Error("Title is required");
    }

    await createNote({ title, content, tag });
    redirect("/notes/filter/all");
  };

  // const OrderFormSchema = Yup.object().shape({
  //   title: Yup.string()
  //     .min(3, "Title must be at least 3 characters")
  //     .max(50, "Title is too long")
  //     .required("Title is required"),
  //   content: Yup.string().max(500, "Content is too long"),
  //   tag: Yup.string()
  //   .oneOf(["Todo", "Work", "Personal", "Meeting", "Shopping"], "Invalid tag")
  //   .required("Tag is required"),
  // });

  return (
    // <Formik
    //   initialValues={{ title: "", content: "", tag: "Todo" }}
    //   validationSchema={OrderFormSchema}
    //   onSubmit={(values) => {
    //     createMutation.mutate(values);
    //     console.log(values);

    //     // onCreate(values);
    //     // onClose();
    //   }}
    // >
    // {({ isValid, dirty }) =>(
    <form action={handleSubmit}  className={styles.form}>
      <div className={styles.formGroup}>
        <label className={styles.label}>
          Title
        </label>
        <input
          className={styles.field}
          type="text"
          name="title"
          defaultValue={draft?.title} 
          onChange={handleChange}
          
        />
        {/* <ErrorMessage
            name="title"
            component="span"
            className={styles.error}
          /> */}
      </div>

      <div className={styles.formGroup}>
        <label className={styles.label}>
          Content
        </label>

        <textarea
          className={styles.field}
          name="content"
          rows={8}
          defaultValue={draft?.content} 
          onChange={handleChange}
          
        />

        {/* <ErrorMessage
            name="content"
            component="span"
            className={styles.error}
          /> */}
      </div>

      <div className={styles.formGroup}>
        <label className={styles.label}>
          Tag
        </label>
        <select name="tag"
        defaultValue={draft?.tag} onChange={handleChange}
        >
          <option value="Todo">Todo</option>
          <option value="Work">Work</option>
          <option value="Personal">Personal</option>
          <option value="Meeting">Meeting</option>
          <option value="Shopping">Shopping</option>
        </select>

        {/* <ErrorMessage name="tag" component="span" className={styles.error} /> */}
      </div>

      <div className={styles.actions}>
        <button type="button" className={styles.cancelButton} onClick={handleCancel}>
          Cancel
        </button>

        <button type="submit" className={styles.submitButton}>
          Create note
        </button>
      </div>
    </form>
    // )}
    // </Formik>
  );
}
