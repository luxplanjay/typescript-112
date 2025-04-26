import { Field, Form, Formik, FormikHelpers } from "formik";

interface OrderFormValues {
  username: string;
  email: string;
}

const initialValues: OrderFormValues = {
  username: "Jacob Mercer",
  email: "jacob@mail.com",
};

export default function OrderForm() {
  const handleSubmit = (
    values: OrderFormValues,
    actions: FormikHelpers<OrderFormValues>
  ) => {};

  return (
    <Formik initialValues={initialValues} onSubmit={handleSubmit}>
      <Form>
        <Field type="text" name="username" />
        <Field type="email" name="email" />
        <button type="submit">Submit</button>
      </Form>
    </Formik>
  );
}
