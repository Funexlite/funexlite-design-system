import type { Meta, StoryObj } from '@storybook/react';
import { Button } from './Button';

const meta: Meta<typeof Button> = {
    title: 'Components/Button',
    component: Button,
    argTypes: {
        variant: { control: 'select', options: ['primary', 'secondary', 'danger'] },
        size: { control: 'radio', options: ['sm', 'md', 'lg'] },
        isLoading: { control: 'boolean' },
        disabled: { control: 'boolean' },
    },
};

export default meta;
type Story = StoryObj<typeof Button>;

export const Primary: Story = {
    args: { children: 'Click Me', variant: 'primary', size: 'md' },
};

export const Loading: Story = {
    args: { children: 'Submitting', isLoading: true, variant: 'primary' },
};