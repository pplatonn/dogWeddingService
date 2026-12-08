import React, { useCallback } from "react";
import { Form } from "../Form";
import { Input } from "../Input";
import { Button } from "../Button";
import { SubmitHandler, useForm } from "react-hook-form";
import { weddingFormValues } from "../../types/formTypes";
import { ErrorSection } from "../ErrorSection";
import { useFormSchema } from "./formSchema";
import { yupResolver } from "@hookform/resolvers/yup";
import { Size } from "../../sizes/size";

export function FormSection() {
  const handleFormSubmit: SubmitHandler<weddingFormValues> = useCallback(
    (data) => {
      console.log(data);
      // loginFetchFn() ...
      // }, [loginFetchFn, weddingFormValues]);
    },
    [],
  );

  const canUpdate = true;

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<weddingFormValues>({
    resolver: yupResolver(useFormSchema()),
    mode: "onSubmit",
  });

  function handleButtonOnClick() {
    console.log("clicked");
  }

  return (
    <Form onSubmit={handleSubmit(handleFormSubmit)}>
      <Input
        id="firstDogName"
        type="text"
        {...register("firstDogName")}
        isDisabled={!canUpdate}
      />
      {errors.firstDogName && (
        <ErrorSection>{errors.firstDogName.message}</ErrorSection>
      )}
      <Input
        id="secondDogName"
        type="text"
        {...register("secondDogName")}
        isDisabled={!canUpdate}
      />
      {errors.secondDogName && (
        <ErrorSection>{errors.secondDogName.message}</ErrorSection>
      )}
      <Input
        id="weddingDate"
        type="date"
        {...register("weddingDate")}
        isDisabled={!canUpdate}
      />
      {errors.weddingDate && (
        <ErrorSection>{errors.weddingDate.message}</ErrorSection>
      )}
      <Button
        onClick={handleButtonOnClick}
        type="submit"
        size={Size.MEDIUM}
        isDisabled={!canUpdate}
        variant="primary"
      >
        Отправить
      </Button>
    </Form>
  );
}
