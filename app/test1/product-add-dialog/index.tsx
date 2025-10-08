import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useContext, useState } from "react";
import { TestPageQueryContext } from "../page-query-provider";
import { toast } from "sonner";

export function ProductAddDialog() {
  const {
    mutations: { posts },
  } = useContext(TestPageQueryContext);

  const [name, setName] = useState("Pedro Duarte");
  const [open, setOpen] = useState(false);

  const onSave = () => {
    posts.mutate(
      { title: name },
      {
        onSuccess: (d) => {
          toast("Item has been created", {
            description: `id: ${d.id}, title: ${d.title}`,
          });
          setOpen(false);
        },
      },
    );
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <form>
        <DialogTrigger onClick={() => setOpen(!open)} asChild>
          <Button variant="outline">Add New Product</Button>
        </DialogTrigger>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Add Product</DialogTitle>
            <DialogDescription>Add New Prodcut by name</DialogDescription>
          </DialogHeader>
          <div className="grid gap-4">
            <div className="grid gap-3">
              <Label htmlFor="name-1">Name</Label>
              <Input
                id="name-1"
                name="name"
                defaultValue={name}
                onChange={(e) => setName(e.currentTarget.value)}
              />
            </div>
          </div>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline">Cancel</Button>
            </DialogClose>
            <Button onClick={onSave}>Save changes</Button>
          </DialogFooter>
        </DialogContent>
      </form>
    </Dialog>
  );
}
