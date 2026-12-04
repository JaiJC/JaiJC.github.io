/// <reference types="react" />

declare module 'react-icons/fa' {
  import { FC, SVGAttributes } from 'react'
  export interface IconBaseProps extends SVGAttributes<SVGElement> {
    children?: never;
    size?: string | number;
    color?: string;
    title?: string;
  }

  export type IconType = FC<IconBaseProps>;

  export const FaGithub: IconType;
  export const FaLinkedin: IconType;
  export const FaExternalLinkAlt: IconType;
  export const FaDownload: IconType;
  export const FaBook: IconType;
  export const FaLaptopCode: IconType;
  export const FaHeart: IconType;
}

declare module 'react-icons/fi' {
  export * from 'react-icons/fa'
}

declare module 'react-icons/*' {
  export * from 'react-icons/fa'
}