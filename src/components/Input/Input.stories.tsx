import type { Meta, StoryObj } from '@storybook/react';
import { Input } from './Input';

const meta: Meta<typeof Input> = {
    title: 'Components/Input',
    component: Input,
    args: {
        label: 'Email address',
        placeholder: 'you@example.com',
    },
};

export default meta;
type Story = StoryObj<typeof Input>;

export const Default: Story = {
    args: {
        helperText: 'We will only use this for account notices.',
    },
};

export const WithError: Story = {
    args: {
        value: 'invalid-email',
        error: 'Please enter a valid email address.',
    },
};