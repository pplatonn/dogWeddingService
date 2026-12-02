import React from "react";
import { Form } from "../Form";
import { Input } from "../Input";
import { Button } from "../Button";
import { Resolver, useForm } from "react-hook-form";
import { weddingFormValues } from "../../types/formTypes";
import { ErrorSection } from "../ErrorSection";
import { formSchema } from "./formSchema";
import { yupResolver } from "@hookform/resolvers/yup";

export function FormSection() {
  const handleFormSubmit = (data) => {
    console.log(data);
  };

  const canUpdate = true;

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<weddingFormValues>({
    resolver: yupResolver(formSchema) as Resolver<weddingFormValues>,
  });

  return (
    <Form onSubmit={handleSubmit(handleFormSubmit)}>
      <Input
        id="firstDogName"
        name="firstDogName"
        {...register("firstDogName")}
        isDisabled={!canUpdate}
      />
      <ErrorSection children={errors.firstDogName.message} />
      <Input
        id="secondDogName"
        name="secondDogName"
        {...register("secondDogName")}
        isDisabled={!canUpdate}
      />
      <ErrorSection children={errors.secondDogName.message} />
      <Input
        id="weddingDate"
        name="weddingDate"
        {...register("weddingDate")}
        isDisabled={!canUpdate}
      />
      <ErrorSection children={errors.weddingDate.message} />
      <Button type="submit" onClick={handleSubmit}>
        Отправить
      </Button>
    </Form>
  );
}
