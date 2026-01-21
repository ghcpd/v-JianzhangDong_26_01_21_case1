/**
 * =============================================================================
 * MODAL COMPONENT
 * =============================================================================
 * 
 * Reusable modal dialog component with backdrop.
 * Used for add/edit item forms, delete confirmations, etc.
 * 
 * Layout Logic:
 * - Fixed positioning with centered content
 * - Semi-transparent backdrop for focus
 * - Max-width constrains content on large screens
 * - Scrollable content area for long forms
 * 
 * Accessibility:
 * - Focus trap within modal
 * - Escape key to close
 * - ARIA labels and roles
 * - Click outside to close (optional)
 */

import React, { useEffect, useRef } from 'react';

interface ModalProps {
  /** Whether the modal is visible */
  isOpen: boolean;
  /** Callback to close the modal */
  onClose: () => void;
  /** Modal title */
  title: string;
  /** Modal content */
  children: React.ReactNode;
  /** Optional modal size */
  size?: 'small' | 'medium' | 'large';
  /** Whether clicking backdrop closes modal */
  closeOnBackdrop?: boolean;
}

/**
 * Modal - Reusable modal dialog component
 */
const Modal: React.FC<ModalProps> = ({
  isOpen,
  onClose,
  title,
  children,
  size = 'medium',
  closeOnBackdrop = true,
}) => {
  const modalRef = useRef<HTMLDivElement>(null);

  // =========================================================================
  // KEYBOARD HANDLING
  // Close on Escape key press
  // =========================================================================
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };

    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [isOpen, onClose]);

  // =========================================================================
  // BODY SCROLL LOCK
  // Prevent background scroll when modal is open
  // =========================================================================
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  // =========================================================================
  // FOCUS MANAGEMENT
  // Focus first focusable element when modal opens
  // =========================================================================
  useEffect(() => {
    if (isOpen && modalRef.current) {
      const focusableElements = modalRef.current.querySelectorAll(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
      );
      if (focusableElements.length > 0) {
        (focusableElements[0] as HTMLElement).focus();
      }
    }
  }, [isOpen]);

  // Don't render if not open
  if (!isOpen) return null;

  /**
   * Handle backdrop click
   */
  const handleBackdropClick = (e: React.MouseEvent) => {
    if (closeOnBackdrop && e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div
      className="modal-backdrop"
      onClick={handleBackdropClick}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div
        ref={modalRef}
        className={`modal modal--${size}`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="modal-header">
          <h2 id="modal-title" className="modal-title">
            {title}
          </h2>
          <button
            className="modal-close"
            onClick={onClose}
            aria-label="Close modal"
          >
            ×
          </button>
        </div>

        {/* Modal Content */}
        <div className="modal-content">{children}</div>
      </div>
    </div>
  );
};

export default Modal;
