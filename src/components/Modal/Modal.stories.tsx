import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { Modal } from './Modal';
import { Button } from '../Button/Button';

const meta: Meta<typeof Modal> = {
    title: 'Components/Modal',
    component: Modal,
};

export default meta;
type Story = StoryObj<typeof Modal>;

export const InteractiveDialog: Story = {
    render: () => {
        const [open, setOpen] = useState(false);
        return (
            <>
                <Button onClick={() => setOpen(true)}>Open Modal</Button>
                <Modal isOpen={open} onClose={() => setOpen(false)} title="Delete Workspace">
                    <p>This action permanently removes the workspace and its tokens.</p>
                    <div style={{ display: 'flex', gap: '8px', justifyContent: 'flex-end', marginTop: '16px' }}>
                        <Button variant="secondary" onClick={() => setOpen(false)}>
                            Cancel
                        </Button>
                        <Button variant="danger" onClick={() => setOpen(false)}>
                            Confirm Delete
                        </Button>
                    </div>
                </Modal>
            </>
        );
    },
};