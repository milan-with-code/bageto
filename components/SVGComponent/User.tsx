import React from "react";
import Svg, { Path, SvgProps } from "react-native-svg";

const User: React.FC<SvgProps> = ({ fill = "currentColor", ...props }) => (
  <Svg
    width={25}
    height={24}
    viewBox="0 0 25 24"
    fill="none"
    {...props}
  >
    <Path
      d="M8.30933 6.5C8.30933 4.294 10.1033 2.5 12.3093 2.5C14.5153 2.5 16.3093 4.294 16.3093 6.5C16.3093 8.706 14.5153 10.5 12.3093 10.5C10.1033 10.5 8.30933 8.706 8.30933 6.5ZM14.3003 12.5H10.3003C6.24029 12.5 4.80029 15.473 4.80029 18.019C4.80029 20.296 6.01134 21.5 8.30334 21.5H16.2972C18.5892 21.5 19.8003 20.296 19.8003 18.019C19.8003 15.473 18.3603 12.5 14.3003 12.5Z"
      fill={fill}
    />
  </Svg>
);

export default User;
