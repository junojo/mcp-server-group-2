import React from 'react';
import './ModalSheet.css';

/**
 * ModalSheet Component - Uber Base Gallery
 * 
 * A modal sheet component with artwork at the top, typically used for informational
 * dialogs, confirmations, or detailed content presentation.
 * 
 * @param {string} title - The title displayed in the sheet header
 * @param {string} artworkUrl - URL for the artwork/image (200px height)
 * @param {string} content - The main content text
 * @param {string} buttonLabel - The action button text
 * @param {function} onButtonClick - Callback function when button is clicked
 * @param {function} onClose - Callback function when sheet should close
 * @param {boolean} isOpen - Whether the modal sheet is open
 * @param {string} className - Additional CSS classes
 */
function ModalSheet({
  title = 'Title',
  artworkUrl = '',
  content = 'Proin ut dui sed metus pharetra hend rerit vel non mi. Nulla ornare faucibus ex, non facilisis nisl. Maecenas aliquet mauris ut tempus',
  buttonLabel = 'Done',
  onButtonClick,
  onClose,
  isOpen = false,
  className = ''
}) {
  const handleButtonClick = (e) => {
    if (onButtonClick) {
      onButtonClick(e);
    }
  };

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget && onClose) {
      onClose();
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Escape' && onClose) {
      onClose();
    }
  };

  React.useEffect(() => {
    if (isOpen) {
      document.addEventListener('keydown', handleKeyDown);
      // Prevent body scroll when modal is open
      document.body.style.overflow = 'hidden';
      
      return () => {
        document.removeEventListener('keydown', handleKeyDown);
        document.body.style.overflow = '';
      };
    }
  }, [isOpen]);

  if (!isOpen) {
    return null;
  }

  return (
    <div 
      className={`modal-sheet-backdrop ${className}`}
      onClick={handleBackdropClick}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-sheet-title"
      data-name="Modal Sheet"
    >
      <div 
        className="modal-sheet"
        data-name="Modal Sheet / Artwork top"
        data-node-id="22326:318154"
      >
        {/* Sheet Header */}
        <div 
          className="modal-sheet__header"
          data-name="Sheet header"
          data-node-id="22326:318167"
        >
          <div className="modal-sheet__header-content">
            <div className="modal-sheet__title-container">
              <h2 
                id="modal-sheet-title"
                className="modal-sheet__title"
              >
                {title}
              </h2>
            </div>
          </div>
          
          {/* Divider */}
          <div 
            className="modal-sheet__divider"
            data-name="Section divider"
            data-node-id="21908:248139"
            role="separator"
            aria-hidden="true"
          />
        </div>

        {/* Artwork */}
        {artworkUrl && (
          <div 
            className="modal-sheet__artwork"
            data-name="Lifestyle Photos"
            data-node-id="20590:221987"
          >
            <img 
              src={artworkUrl}
              alt=""
              className="modal-sheet__artwork-image"
              loading="lazy"
            />
          </div>
        )}

        {/* Content */}
        <div 
          className="modal-sheet__content"
          data-name="Content"
          data-node-id="22326:318169"
        >
          <p className="modal-sheet__content-text">
            {content}
          </p>
        </div>

        {/* Button Dock */}
        <div 
          className="modal-sheet__button-dock"
          data-name="Button dock"
          data-node-id="22326:318171"
        >
          <div className="modal-sheet__button-container">
            <div className="modal-sheet__action">
              <button
                type="button"
                className="modal-sheet__button"
                onClick={handleButtonClick}
                aria-label={buttonLabel}
              >
                <div className="modal-sheet__button-label">
                  {buttonLabel}
                </div>
              </button>
            </div>
          </div>

          {/* Home Indicator */}
          <div 
            className="modal-sheet__home-indicator"
            data-name="Home Indicator"
            data-node-id="22118:357638"
            aria-hidden="true"
          >
            <div className="modal-sheet__home-indicator-bg" />
            <div className="modal-sheet__home-indicator-grabber" />
          </div>
        </div>
      </div>
    </div>
  );
}

export default ModalSheet;

