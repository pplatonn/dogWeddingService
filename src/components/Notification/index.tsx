import React from "react";
import { Button } from "../Button/index";
import { Size } from "../../sizes/size";

type NotificationProps = {
  message: string;
  title: string;
};

export function Notification({ title, message }: NotificationProps) {
  return (
    <div>
      <div>
        <Button
          isDisabled={false}
          variant="secondary"
          size={Size.XSMALL}
          type="button"
        >
          Закрыть
        </Button>
      </div>
      <div>
        <h1>{title}</h1>
        <p>{message}</p>
      </div>
    </div>
  );
}
