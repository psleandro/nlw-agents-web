import { useForm } from "react-hook-form";
import { z } from "zod";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "./ui/card";

ImageBitmapRenderingContext;

import { zodResolver } from "@hookform/resolvers/zod";
import { useCreateRoom } from "@/http/use-create-room";
import { Button } from "./ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "./ui/form";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";

const createRoomSchema = z.object({
  name: z.string().min(3),
  description: z.string(),
});

type CreateRoom = z.infer<typeof createRoomSchema>;

export const CreateRoomForm = () => {
  const { mutateAsync: createRoom } = useCreateRoom();
  const form = useForm<CreateRoom>({
    defaultValues: { name: "", description: "" },
    resolver: zodResolver(createRoomSchema),
  });

  const handleCreateRoom = async (data: CreateRoom) => {
    await createRoom(data);
    form.reset();
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Criar Sala</CardTitle>
        <CardDescription>
          Crie uma nova sala para começar a fazer perguntas e receber respostas
          da I.A
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form
            className="flex flex-col gap-4"
            onSubmit={form.handleSubmit(handleCreateRoom)}
          >
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Nome da sala</FormLabel>
                  <FormControl>
                    <Input {...field} placeholder="Digite o nome da sala..." />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="description"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Descrição</FormLabel>
                  <FormControl>
                    <Textarea {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <Button type="submit">Criar Sala</Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
};
