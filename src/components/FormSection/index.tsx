import React from 'react';
import {Form} from "../Form";
import {Input} from "../Input";
import {Button} from "../Button";
import {useForm} from "react-hook-form";
import {weddingFormValues} from "../../types/formTypes";

const handleSubmit = (data: FormData) => {}

export function FormSection() {
    const {register, handleSubmit, formState: {errors} } = useForm<weddingFormValues>({defaultValues: {firstDogName: '', secondDogName: '', weddingDate: ''}});

    return(
        <Form onSubmit={handleSubmit(onSubmit)}>
<Input id='firstDogName'/>
<Input id='secondDogName'/>
<Input id='weddingDate'/>
            <Button>Отправить</Button>
        </Form>
    )
}