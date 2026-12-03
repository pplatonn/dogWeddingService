import React from "react";
import * as yup from "yup";
import { object, ObjectSchema } from "yup";

export const useFormSchema = (): ObjectSchema<any> => {
  const formSchema: any = React.useMemo(() =>
    object({
      firstDogName: yup.string().required(),
      secondDogName: yup.string().required(),
      weddingDate: yup.string().required(),
    }).required(),
  );
  return formSchema;
};
