export const GalleryIcon = ({strokeColor}) => {
    return (
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M6.8 13L10 10L12.1333 11.5L15.1556 8.5L17.8222 11M2 7.5V16.5H12.6667M8.4 6.5V6.4248M18 12.5V4.5C18 3.94772 17.5523 3.5 17 3.5H6.2C5.64771 3.5 5.2 3.94772 5.2 4.5V12.5C5.2 13.0523 5.64772 13.5 6.2 13.5H17C17.5523 13.5 18 13.0523 18 12.5Z" 
        stroke={strokeColor}
        strokeLinecap="round" 
        strokeLinejoin="round"/>
        </svg>
    )
}