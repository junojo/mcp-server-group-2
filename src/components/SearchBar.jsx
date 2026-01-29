import React from 'react';
import './SearchBar.css';

const IconSearch = () => (
  <svg className="search-bar__icon-search" width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" data-name="icon-search" data-node-id="7:36">
    <path fillRule="evenodd" clipRule="evenodd" d="M6.5 2C4.01472 2 2 4.01472 2 6.5C2 8.98528 4.01472 11 6.5 11C7.55375 11 8.51599 10.6385 9.27929 10.0394L12.6197 13.3799C12.9126 13.6728 13.3874 13.6728 13.6803 13.3799C13.9732 13.087 13.9732 12.6122 13.6803 12.3193L10.3398 8.97885C10.9389 8.21555 11.3004 7.25331 11.3004 6.19956C11.3004 3.71428 9.28572 1.69956 6.80044 1.69956L6.5 2ZM3.5 6.5C3.5 4.84315 4.84315 3.5 6.5 3.5C8.15685 3.5 9.5 4.84315 9.5 6.5C9.5 8.15685 8.15685 9.5 6.5 9.5C4.84315 9.5 3.5 8.15685 3.5 6.5Z" fill="#545454"/>
  </svg>
);

const IconTime = () => (
  <svg className="search-bar__icon-time" width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" data-name="icon-time" data-node-id="7:77">
    <path fillRule="evenodd" clipRule="evenodd" d="M8 14C11.3137 14 14 11.3137 14 8C14 4.68629 11.3137 2 8 2C4.68629 2 2 4.68629 2 8C2 11.3137 4.68629 14 8 14ZM8.75 5C8.75 4.58579 8.41421 4.25 8 4.25C7.58579 4.25 7.25 4.58579 7.25 5V8C7.25 8.27614 7.38885 8.53409 7.61803 8.68404L10.118 10.184C10.4632 10.4041 10.9142 10.2946 11.1343 9.94939C11.3543 9.60421 11.2449 9.15324 10.8997 8.93315L8.75 7.63397V5Z" fill="black"/>
  </svg>
);

const IconArrow = () => (
  <svg className="search-bar__icon-arrow" width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" data-name="icon-arrow" data-node-id="7:57">
    <path d="M6 4L10 8L6 12" stroke="black" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const SearchBar = ({ 
  placeholder = 'Where to?',
  timeLabel = 'Now',
  onSearchClick,
  onTimeClick,
  className = ''
}) => {
  return (
    <div 
      className={`search-bar ${className}`}
      data-name="search-bar" 
      data-node-id="7:83"
    >
      <button 
        className="search-bar__search-section"
        onClick={onSearchClick}
        aria-label="Search location"
      >
        <IconSearch />
        <span className="search-bar__placeholder">{placeholder}</span>
      </button>
      
      <button 
        className="search-bar__time-section"
        onClick={onTimeClick}
        aria-label="Select time"
      >
        <IconTime />
        <span className="search-bar__time-label">{timeLabel}</span>
        <IconArrow />
      </button>
    </div>
  );
};

export default SearchBar;

