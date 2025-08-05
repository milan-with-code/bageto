import * as React from "react";
import Svg, { Path } from "react-native-svg";
const Heart = ({ fill = "currentColor", ...props }) => (
    <Svg
        width={25}
        height={24}
        viewBox="0 0 25 24"
        fill="none"
        {...props}
    >
        <Path
            d="M21.7304 11.4651C20.5574 17.5151 12.9005 21.0001 12.9005 21.0001C12.9005 21.0001 5.24344 17.5151 4.06944 11.4651C3.34944 7.75308 4.92249 4.01906 8.92149 4.00006C11.9005 3.98606 12.9005 6.98803 12.9005 6.98803C12.9005 6.98803 13.9005 3.98506 16.8785 4.00006C20.8865 4.01906 22.4504 7.75408 21.7304 11.4651Z"
            fill={fill}
        />
    </Svg>
);
export default Heart;
