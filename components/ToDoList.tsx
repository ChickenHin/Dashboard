"use client";
import { format } from "date-fns";
import { CalendarIcon } from "lucide-react";
import { useState } from "react";
import { Button } from "./ui/button";
import { Calendar } from "./ui/calendar";
import { Card } from "./ui/card";
import { Checkbox } from "./ui/checkbox";
import { Label } from "./ui/label";
import { Popover, PopoverContent, PopoverTrigger } from "./ui/popover";
import { ScrollArea } from "./ui/scroll-area";

const ToDoList = () => {
	const [date, setDate] = useState<Date | undefined>(new Date());
	const [open, setOpen] = useState(false);
	return (
		<div>
			<h1 className="text-lg font-medium mb-6">Todo List</h1>
			<Popover open={open} onOpenChange={setOpen}>
				<PopoverTrigger asChild>
					<Button className="w-full">
						<CalendarIcon />
						{date ? format(date, "PPP") : <span>Pick a date</span>}
					</Button>
				</PopoverTrigger>
				<PopoverContent className="p-0 w-auto">
					<Calendar
						mode="single"
						selected={date}
						onSelect={(date) => {
							setDate(date);
							setOpen(false);
						}}
					/>
				</PopoverContent>
			</Popover>
			<ScrollArea className="h-[400px] mt-4 overflow-y-auto [&_[data-slot=scroll-area-viewport]>div]:block! px-4">
				<div className="flex flex-col gap-4">
					<Card className="p-4">
						<div className="flex items-center gap-4">
							<Checkbox id="item1" defaultChecked />
							<Label htmlFor="item1" className="text-sm text-muted-foreground">
								asjkfhkshfkashfkasjhfasfhaksjfhakfasf ksdhfjksdhfdshfjsdf
							</Label>
						</div>
					</Card>
					<Card className="p-4">
						<div className="flex items-center gap-4">
							<Checkbox id="item1" />
							<Label htmlFor="item1" className="text-sm text-muted-foreground">
								asjkfhkshfkashfkasjhfasfhaksjfhakfasf ksdhfjksdhfdshfjsdf
							</Label>
						</div>
					</Card>
					<Card className="p-4">
						<div className="flex items-center gap-4">
							<Checkbox id="item1" />
							<Label htmlFor="item1" className="text-sm text-muted-foreground">
								asjkfhkshfkashfkasjhfasfhaksjfhakfasf ksdhfjksdhfdshfjsdf
							</Label>
						</div>
					</Card>
					<Card className="p-4">
						<div className="flex items-center gap-4">
							<Checkbox id="item1" defaultChecked />
							<Label htmlFor="item1" className="text-sm text-muted-foreground">
								asjkfhkshfkashfkasjhfasfhaksjfhakfasf ksdhfjksdhfdshfjsdf
							</Label>
						</div>
					</Card>
					<Card className="p-4">
						<div className="flex items-center gap-4">
							<Checkbox id="item1" defaultChecked />
							<Label htmlFor="item1" className="text-sm text-muted-foreground">
								asjkfhkshfkashfkasjhfasfhaksjfhakfasf ksdhfjksdhfdshfjsdf
							</Label>
						</div>
					</Card>
					<Card className="p-4">
						<div className="flex items-center gap-4">
							<Checkbox id="item1" defaultChecked />
							<Label htmlFor="item1" className="text-sm text-muted-foreground">
								asjkfhkshfkashfkasjhfasfhaksjfhakfasf ksdhfjksdhfdshfjsdf
							</Label>
						</div>
					</Card>
					<Card className="p-4">
						<div className="flex items-center gap-4">
							<Checkbox id="item1" defaultChecked />
							<Label htmlFor="item1" className="text-sm text-muted-foreground">
								asjkfhkshfkashfkasjhfasfhaksjfhakfasf ksdhfjksdhfdshfjsdf
							</Label>
						</div>
					</Card>
					<Card className="p-4">
						<div className="flex items-center gap-4">
							<Checkbox id="item1" defaultChecked />
							<Label htmlFor="item1" className="text-sm text-muted-foreground">
								asjkfhkshfkashfkasjhfasfhaksjfhakfasf ksdhfjksdhfdshfjsdf
							</Label>
						</div>
					</Card>
					<Card className="p-4">
						<div className="flex items-center gap-4">
							<Checkbox id="item1" defaultChecked />
							<Label htmlFor="item1" className="text-sm text-muted-foreground">
								asjkfhkshfkashfkasjhfasfhaksjfhakfasf ksdhfjksdhfdshfjsdf
							</Label>
						</div>
					</Card>
					<Card className="p-4">
						<div className="flex items-center gap-4">
							<Checkbox id="item1" defaultChecked />
							<Label htmlFor="item1" className="text-sm text-muted-foreground">
								asjkfhkshfkashfkasjhfasfhaksjfhakfasf ksdhfjksdhfdshfjsdf
							</Label>
						</div>
					</Card>
				</div>
			</ScrollArea>
		</div>
	);
};

export default ToDoList;
