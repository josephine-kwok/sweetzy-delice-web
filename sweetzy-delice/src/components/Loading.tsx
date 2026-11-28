
import { CakeSlice } from "lucide-react"

interface IProps {
    message?: string
}

export default function Loading({ message = "Preparing something sweet..." }: IProps) {
    return (
        <div className="flex flex-col justify-center items-center min-h-[50vh] gap-4">

            <div className="animate-bounce">
                <CakeSlice
                    size={50}
                    className="text-[#C2410C]"
                />
            </div>

            <p className="text-[#89573A] font-medium animate-pulse">
                {message}
            </p>

        </div>
    )
}
