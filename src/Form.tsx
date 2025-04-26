interface FormProps {
  onSubmit: (name: string) => void;
}

// Form action
export default function Form({ onSubmit }: FormProps) {
  const handleSubmit = (formData: FormData) => {
    console.log(Object.fromEntries(formData));

    const username = formData.get("username") as string;
    onSubmit(username);
  };

  return (
    <form action={handleSubmit}>
      <input type="text" name="username" />
      <button type="submit">Submit</button>
    </form>
  );
}

// export default function Form(props: FormProps) {
//   const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
//     event.preventDefault();

//     const formData = new FormData(event.currentTarget);
//     console.log(formData.get("username"));

//     console.log(Object.fromEntries(formData));
//   };

//   return (
//     <form onSubmit={handleSubmit}>
//       <input type="text" name="username" />
//       <button type="submit">Submit</button>
//     </form>
//   );
// }
