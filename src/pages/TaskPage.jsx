import { useNavigate, useSearchParams } from "react-router-dom";
import { ChevronLeftIcon } from "lucide-react";

function TaskPage() {
    const navigate = useNavigate()
    const [searchParams] = useSearchParams()
    const title = searchParams.get("title")
    const description = searchParams.get("description")

    function onBackClick() {
        navigate(-1)
    }

    return (
        <div className="w-screen h-screen bg-slate-500 flex justify-center p-6">
            <div className="w-[500px]  space-y-4 ">
                <div className="flex justify-center relative mb-6">
                    <button onClick={onBackClick} className="absolute left-0 bottom-0 text-slate-100">
                        <ChevronLeftIcon />
                    </button>
                    <h1 className="text-3xl font-bold  text-center text-slate-100">
                        Tasks Details
                    </h1>
                </div>

                <div className="bg-slate-200 p-4 rounded-md">
                    <h2 className="text-xl font-bold text-slate-600">{title}</h2>
                    <p className="text-slate-600">{description}</p>
                </div>

            </div>
        </div>
    );
}

export default TaskPage;