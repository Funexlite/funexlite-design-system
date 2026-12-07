import type { Meta, StoryObj } from '@storybook/react';
import { ToastProvider, useToast } from './ToastProvider';
import { Button } from '../Button/Button';

const meta: Meta<typeof ToastProvider> = {
    title: 'Components/ToastProvider',
    component: ToastProvider,
};

export default meta;
type Story = StoryObj<typeof ToastProvider>;

const ToastDemoButtons = () => {
    const { addToast } = useToast();
    return (
        <div style={{ display: 'flex', gap: '8px' }}>
            <Button onClick={() => addToast('Changes saved to repository.', 'success')}>
                Success Toast
            </Button>
            <Button variant="danger" onClick={() => addToast('Build failed on coverage gate.', 'error')}>
                Error Toast
            </Button>
        </div>
    );
};

export const Notifications: Story = {
    render: () => (
        <ToastProvider>
            <ToastDemoButtons />
        </ToastProvider>
    ),
};