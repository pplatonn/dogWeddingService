import React from "react";
import * as yup from "yup";

export const formSchema = yup
  .object({
    firstDogName: yup.string().required(),
    secondDogName: yup.string().required(),
    weddingDate: yup.string().required(),
  })
  .required();
