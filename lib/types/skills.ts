import { IconType } from "react-icons"

export type Skill = {
    name: string
    icon: IconType
    level: number
    featured?: boolean
}