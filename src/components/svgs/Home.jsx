export const Home = ({strokeColor}) => {
    return (
        <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path 
        d="M4 12.5547C4 12.0622 4.25069 11.6001 4.67276 11.3147L15.0728 4.28156C15.6279 3.90615 16.3721 3.90615 16.9272 4.28156L27.3272 11.3147C27.7493 11.6001 28 12.0622 28 12.5547V25.7176C28 26.9781 26.9255 28 25.6 28H6.4C5.07452 28 4 26.9781 4 25.7176V12.5547Z" 
        stroke={strokeColor} 
        strokeWidth="2"/>
        </svg>
    )
}