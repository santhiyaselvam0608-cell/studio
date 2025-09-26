import { cn } from "@/lib/utils"

export function Logo({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      className={cn("h-6 w-auto", className)}
    >
      <path
        d="M5.61,16.27l-3.32-3.32a.5.5,0,0,1,0-.71l3.32-3.32a.5.5,0,0,1,.71.71L3.71,12.27l2.62,2.62a.5.5,0,0,1,0,.71A.5.5,0,0,1,5.61,16.27Z"
        className="fill-primary"
      />
      <path
        d="M18.39,16.27a.5.5,0,0,1-.35-.15.5.5,0,0,1,0-.71l2.62-2.62-2.62-2.62a.5.5,0,0,1,.71-.71l3.32,3.32a.5.5,0,0,1,0,.71l-3.32,3.32A.5.5,0,0,1,18.39,16.27Z"
        className="fill-primary"
      />
      <path
        d="M14.41,20.59a.5.5,0,0,1-.4-.2l-6-15a.5.5,0,1,1,.8-.4l6,15a.5.5,0,0,1-.4.6Z"
        className="fill-primary"
      />
    </svg>
  );
}
