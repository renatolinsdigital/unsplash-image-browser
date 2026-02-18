import { ChangeEvent, KeyboardEvent } from 'react';

export type ReactInputEvent = ChangeEvent<HTMLInputElement> & KeyboardEvent<HTMLInputElement>;
