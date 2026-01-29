import React from 'react';
import './Banner.css';

/**
 * Banner Component
 * 
 * Displays informational, warning, or error messages with optional icon and text.
 * Based on Uber Base Gallery design system.
 * 
 * @param {Object} props - Component props
 * @param {string} props.heading - Headline text
 * @param {string} props.paragraph - Description text
 * @param {boolean} props.showHeading - Show/hide heading
 * @param {boolean} props.showParagraph - Show/hide paragraph
 * @param {string} props.style - Banner style: "warning" | "info" | "error" | "success"
 * @param {string} props.layout - Layout type: "simple" | "detailed"
 * @param {string} props.hierarchy - Visual hierarchy: "low" | "high"
 * @param {boolean} props.showArtwork - Show/hide icon
 * @param {string} props.className - Additional CSS classes
 * @param {Function} props.onDismiss - Optional dismiss handler
 */
const Banner = ({ 
  heading = 'Headline text',
  paragraph = 'Paragraph text',
  showHeading = true,
  showParagraph = true,
  style = 'warning',
  layout = 'simple',
  hierarchy = 'low',
  showArtwork = true,
  className = '',
  onDismiss
}) => {
  // Style configurations
  const styles = {
    warning: {
      background: '#fdf2dc',
      iconColor: '#f6bc2f',
      textColor: '#000000'
    },
    info: {
      background: '#e6f7ff',
      iconColor: '#1890ff',
      textColor: '#000000'
    },
    error: {
      background: '#fff1f0',
      iconColor: '#de1135',
      textColor: '#000000'
    },
    success: {
      background: '#f6ffed',
      iconColor: '#52c41a',
      textColor: '#000000'
    }
  };

  const currentStyle = styles[style] || styles.warning;

  // Warning icon SVG (as data URLs from Figma)
  const warningIcon = {
    img: "https://www.figma.com/api/mcp/asset/caaa1763-6ad4-4d4d-9f0a-383799c35074",
    img1: "https://www.figma.com/api/mcp/asset/0d53f854-640a-4073-b729-e2cc182c4614",
    img2: "https://www.figma.com/api/mcp/asset/6af64782-408b-4fc2-ac0c-d37963bb05f1"
  };

  return (
    <div 
      className={`banner banner--${style} ${className}`}
      role="alert"
      aria-live="polite"
      data-name="Banner"
      data-node-id="22326:278844"
      style={{
        background: '#ffffff',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-start',
        padding: '16px',
        width: '100%',
        boxSizing: 'border-box'
      }}
    >
      <div 
        data-node-id="22326:279275"
        style={{
          background: currentStyle.background,
          display: 'flex',
          alignItems: 'center',
          borderRadius: '12px',
          width: '100%',
          overflow: 'hidden',
          position: 'relative',
          boxSizing: 'border-box'
        }}
      >
        {/* Icon/Artwork Frame */}
        {showArtwork && (
          <div 
            data-node-id="22326:279276"
            style={{
              display: 'flex',
              alignItems: 'flex-start',
              padding: '16px',
              position: 'relative',
              flexShrink: 0
            }}
          >
            <div 
              data-node-id="22326:279277"
              aria-hidden="true"
              style={{
                position: 'relative',
                width: '36px',
                height: '36px',
                flexShrink: 0
              }}
            >
              {/* Warning Icon - Using nested structure from Figma */}
              <div 
                data-node-id="I22326:279277;1:99580;1:100005"
                style={{
                  position: 'absolute',
                  inset: 0,
                  overflow: 'hidden'
                }}
              >
                <div 
                  data-node-id="I22326:279277;1:99580;1:100005;1:99995"
                  style={{
                    position: 'absolute',
                    left: '2.78%',
                    right: '2.78%',
                    top: '8.87%',
                    bottom: '8.87%'
                  }}
                >
                  {/* Triangle background */}
                  <div 
                    data-node-id="I22326:279277;1:99580;1:100005;1:99996"
                    style={{
                      position: 'absolute',
                      inset: 0
                    }}
                  >
                    <img 
                      src={warningIcon.img} 
                      alt=""
                      style={{
                        display: 'block',
                        width: '100%',
                        height: '100%',
                        maxWidth: 'none'
                      }}
                    />
                  </div>
                  {/* Exclamation mark line */}
                  <div 
                    data-node-id="I22326:279277;1:99580;1:100005;1:99998"
                    style={{
                      position: 'absolute',
                      left: '15.65%',
                      right: '15.7%',
                      top: '23.44%',
                      bottom: '17.13%'
                    }}
                  >
                    <img 
                      src={warningIcon.img1} 
                      alt=""
                      style={{
                        display: 'block',
                        width: '100%',
                        height: '100%',
                        maxWidth: 'none'
                      }}
                    />
                  </div>
                  {/* Exclamation mark dot */}
                  <div 
                    data-node-id="I22326:279277;1:99580;1:100005;1:100000"
                    style={{
                      position: 'absolute',
                      left: '46.76%',
                      right: '46.8%',
                      top: '42.64%',
                      bottom: '25.07%'
                    }}
                  >
                    <img 
                      src={warningIcon.img2} 
                      alt=""
                      style={{
                        display: 'block',
                        width: '100%',
                        height: '100%',
                        maxWidth: 'none'
                      }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Text Frame */}
        <div 
          data-node-id="22326:279278"
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '4px',
            alignItems: 'flex-start',
            flex: '1 0 0',
            minWidth: 0,
            paddingLeft: showArtwork ? '0' : '16px',
            paddingRight: '16px',
            paddingTop: '16px',
            paddingBottom: '16px',
            position: 'relative',
            flexShrink: 0
          }}
        >
          {showHeading && (
            <div 
              data-node-id="22326:279279"
              style={{
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                width: '100%',
                position: 'relative',
                flexShrink: 0
              }}
            >
              <p style={{
                fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
                fontWeight: 500,
                fontSize: '16px',
                lineHeight: '20px',
                color: currentStyle.textColor,
                margin: 0,
                whiteSpace: 'pre-wrap',
                wordWrap: 'break-word'
              }}>
                {heading}
              </p>
            </div>
          )}
          {showParagraph && (
            <div 
              data-node-id="22326:279280"
              style={{
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                width: '100%',
                position: 'relative',
                flexShrink: 0
              }}
            >
              <p style={{
                fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
                fontWeight: 400,
                fontSize: '16px',
                lineHeight: '24px',
                color: currentStyle.textColor,
                margin: 0,
                whiteSpace: 'pre-wrap',
                wordWrap: 'break-word'
              }}>
                {paragraph}
              </p>
            </div>
          )}
        </div>

        {/* Optional Dismiss Button */}
        {onDismiss && (
          <button
            type="button"
            onClick={onDismiss}
            aria-label="Dismiss banner"
            style={{
              position: 'absolute',
              top: '8px',
              right: '8px',
              background: 'transparent',
              border: 'none',
              cursor: 'pointer',
              padding: '8px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              borderRadius: '4px',
              transition: 'background 0.2s ease',
              outline: 'none'
            }}
            onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(0, 0, 0, 0.05)'}
            onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path 
                d="M12 4L4 12M4 4L12 12" 
                stroke="currentColor" 
                strokeWidth="2" 
                strokeLinecap="round" 
                strokeLinejoin="round"
              />
            </svg>
          </button>
        )}
      </div>
    </div>
  );
};

export default Banner;

