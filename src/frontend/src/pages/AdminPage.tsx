import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { BookOpen, Loader2, Pencil, Plus, Trash2, Users } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import { DayOfWeek, SkillLevel } from "../backend.d";
import type { MusicClass } from "../backend.d";
import { SAMPLE_CLASSES } from "../data/sampleClasses";
import {
  useCreateClass,
  useDeleteClass,
  useGetAllClasses,
  useGetAllStudents,
  useUpdateClass,
} from "../hooks/useQueries";

const EMPTY_CLASS: MusicClass = {
  id: "",
  title: "",
  instrumentType: "",
  instructorName: "",
  skillLevel: SkillLevel.beginner,
  dayOfWeek: DayOfWeek.monday,
  time: "",
  duration: BigInt(60),
  maxCapacity: BigInt(10),
  description: "",
};

function ClassForm({
  initial,
  onSave,
  onCancel,
  isPending,
}: {
  initial: MusicClass;
  onSave: (c: MusicClass) => void;
  onCancel: () => void;
  isPending: boolean;
}) {
  const [form, setForm] = useState<MusicClass>({
    ...initial,
    id: initial.id || crypto.randomUUID(),
  });
  const set = (k: keyof MusicClass, v: any) =>
    setForm((p) => ({ ...p, [k]: v }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (
      !form.title ||
      !form.instrumentType ||
      !form.instructorName ||
      !form.time
    ) {
      toast.error("Please fill in all required fields");
      return;
    }
    onSave(form);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <Label>Title *</Label>
          <Input
            value={form.title}
            onChange={(e) => set("title", e.target.value)}
            placeholder="Class title"
            data-ocid="admin.class.title.input"
          />
        </div>
        <div className="space-y-1.5">
          <Label>Instructor *</Label>
          <Input
            value={form.instructorName}
            onChange={(e) => set("instructorName", e.target.value)}
            placeholder="Instructor name"
            data-ocid="admin.class.instructor.input"
          />
        </div>
        <div className="space-y-1.5">
          <Label>Instrument *</Label>
          <Input
            value={form.instrumentType}
            onChange={(e) => set("instrumentType", e.target.value)}
            placeholder="e.g. Piano"
            data-ocid="admin.class.instrument.input"
          />
        </div>
        <div className="space-y-1.5">
          <Label>Time *</Label>
          <Input
            value={form.time}
            onChange={(e) => set("time", e.target.value)}
            placeholder="e.g. 10:00 AM"
            data-ocid="admin.class.time.input"
          />
        </div>
        <div className="space-y-1.5">
          <Label>Day of Week</Label>
          <Select
            value={form.dayOfWeek}
            onValueChange={(v) => set("dayOfWeek", v)}
          >
            <SelectTrigger data-ocid="admin.class.day.select">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {Object.values(DayOfWeek).map((d) => (
                <SelectItem key={d} value={d}>
                  {d.charAt(0).toUpperCase() + d.slice(1)}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-1.5">
          <Label>Skill Level</Label>
          <Select
            value={form.skillLevel}
            onValueChange={(v) => set("skillLevel", v as SkillLevel)}
          >
            <SelectTrigger data-ocid="admin.class.skill.select">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value={SkillLevel.beginner}>Beginner</SelectItem>
              <SelectItem value={SkillLevel.intermediate}>
                Intermediate
              </SelectItem>
              <SelectItem value={SkillLevel.advanced}>Advanced</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-1.5">
          <Label>Duration (min)</Label>
          <Input
            type="number"
            value={Number(form.duration)}
            onChange={(e) => set("duration", BigInt(e.target.value || 60))}
            data-ocid="admin.class.duration.input"
          />
        </div>
        <div className="space-y-1.5">
          <Label>Max Capacity</Label>
          <Input
            type="number"
            value={Number(form.maxCapacity)}
            onChange={(e) => set("maxCapacity", BigInt(e.target.value || 10))}
            data-ocid="admin.class.capacity.input"
          />
        </div>
      </div>
      <div className="space-y-1.5">
        <Label>Description</Label>
        <Textarea
          value={form.description}
          onChange={(e) => set("description", e.target.value)}
          placeholder="Class description"
          rows={3}
          data-ocid="admin.class.description.textarea"
        />
      </div>
      <div className="flex gap-3 justify-end pt-2">
        <Button
          type="button"
          variant="outline"
          onClick={onCancel}
          data-ocid="admin.class.cancel.button"
        >
          Cancel
        </Button>
        <Button
          type="submit"
          disabled={isPending}
          className="bg-primary text-primary-foreground"
          data-ocid="admin.class.save.button"
        >
          {isPending ? (
            <>
              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              Saving...
            </>
          ) : (
            "Save Class"
          )}
        </Button>
      </div>
    </form>
  );
}

export function AdminPage() {
  const { data: backendClasses, isLoading: classesLoading } =
    useGetAllClasses();
  const { data: students = [], isLoading: studentsLoading } =
    useGetAllStudents();
  const { mutateAsync: createClass, isPending: isCreating } = useCreateClass();
  const { mutateAsync: updateClass, isPending: isUpdating } = useUpdateClass();
  const { mutateAsync: deleteClass, isPending: isDeleting } = useDeleteClass();

  const classes =
    backendClasses && backendClasses.length > 0
      ? backendClasses
      : SAMPLE_CLASSES;

  const [showCreate, setShowCreate] = useState(false);
  const [editClass, setEditClass] = useState<MusicClass | null>(null);
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const handleCreate = async (cls: MusicClass) => {
    try {
      await createClass(cls);
      toast.success("Class created!");
      setShowCreate(false);
    } catch {
      toast.error("Failed to create class.");
    }
  };

  const handleUpdate = async (cls: MusicClass) => {
    try {
      await updateClass(cls);
      toast.success("Class updated!");
      setEditClass(null);
    } catch {
      toast.error("Failed to update class.");
    }
  };

  const handleDelete = async () => {
    if (!deleteId) return;
    try {
      await deleteClass(deleteId);
      toast.success("Class deleted.");
      setDeleteId(null);
    } catch {
      toast.error("Failed to delete class.");
    }
  };

  return (
    <main className="min-h-screen pt-24 pb-16">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="font-display text-4xl font-bold mb-2">
            Admin Dashboard
          </h1>
          <p className="text-muted-foreground mb-8">
            Manage classes and view enrolled students.
          </p>

          {/* Stats */}
          <div className="grid grid-cols-2 gap-4 mb-8">
            <Card className="bg-card border-border">
              <CardContent className="p-5 flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-primary/15 flex items-center justify-center">
                  <BookOpen className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="text-2xl font-bold font-display">
                    {classes.length}
                  </p>
                  <p className="text-xs text-muted-foreground">Total Classes</p>
                </div>
              </CardContent>
            </Card>
            <Card className="bg-card border-border">
              <CardContent className="p-5 flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-accent/15 flex items-center justify-center">
                  <Users className="w-5 h-5 text-accent" />
                </div>
                <div>
                  <p className="text-2xl font-bold font-display">
                    {students.length}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Registered Students
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>

          <Tabs defaultValue="classes">
            <TabsList className="mb-6" data-ocid="admin.tabs.list">
              <TabsTrigger value="classes" data-ocid="admin.classes.tab">
                Classes
              </TabsTrigger>
              <TabsTrigger value="students" data-ocid="admin.students.tab">
                Students
              </TabsTrigger>
            </TabsList>

            <TabsContent value="classes">
              <div className="flex justify-between items-center mb-4">
                <h2 className="font-display text-xl font-semibold">
                  All Classes
                </h2>
                <Button
                  onClick={() => setShowCreate(true)}
                  className="bg-primary text-primary-foreground"
                  data-ocid="admin.create.class.button"
                >
                  <Plus className="w-4 h-4 mr-2" /> Add Class
                </Button>
              </div>

              {showCreate && (
                <Card className="bg-card border-border mb-6">
                  <CardHeader>
                    <CardTitle className="font-display text-lg">
                      New Class
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ClassForm
                      initial={EMPTY_CLASS}
                      onSave={handleCreate}
                      onCancel={() => setShowCreate(false)}
                      isPending={isCreating}
                    />
                  </CardContent>
                </Card>
              )}

              {editClass && (
                <Card className="bg-card border-border mb-6">
                  <CardHeader>
                    <CardTitle className="font-display text-lg">
                      Edit: {editClass.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ClassForm
                      initial={editClass}
                      onSave={handleUpdate}
                      onCancel={() => setEditClass(null)}
                      isPending={isUpdating}
                    />
                  </CardContent>
                </Card>
              )}

              {classesLoading ? (
                <div
                  className="flex items-center gap-2 py-10 justify-center"
                  data-ocid="admin.classes.loading_state"
                >
                  <Loader2 className="w-4 h-4 animate-spin text-primary" />
                  <span className="text-muted-foreground text-sm">
                    Loading...
                  </span>
                </div>
              ) : (
                <div
                  className="rounded-lg border border-border overflow-hidden"
                  data-ocid="admin.classes.table"
                >
                  <Table>
                    <TableHeader>
                      <TableRow className="border-border hover:bg-muted/30">
                        <TableHead>Class</TableHead>
                        <TableHead>Instructor</TableHead>
                        <TableHead className="hidden md:table-cell">
                          Day / Time
                        </TableHead>
                        <TableHead className="hidden md:table-cell">
                          Level
                        </TableHead>
                        <TableHead className="text-right">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {classes.map((cls, i) => (
                        <TableRow
                          key={cls.id}
                          className="border-border hover:bg-muted/20"
                          data-ocid={`admin.class.row.${i + 1}`}
                        >
                          <TableCell>
                            <div>
                              <p className="font-medium text-sm">{cls.title}</p>
                              <p className="text-xs text-muted-foreground">
                                {cls.instrumentType}
                              </p>
                            </div>
                          </TableCell>
                          <TableCell className="text-sm text-muted-foreground">
                            {cls.instructorName}
                          </TableCell>
                          <TableCell className="hidden md:table-cell text-sm text-muted-foreground">
                            {cls.dayOfWeek.charAt(0).toUpperCase() +
                              cls.dayOfWeek.slice(1)}{" "}
                            · {cls.time}
                          </TableCell>
                          <TableCell className="hidden md:table-cell">
                            <Badge
                              variant="outline"
                              className="text-xs capitalize"
                            >
                              {cls.skillLevel}
                            </Badge>
                          </TableCell>
                          <TableCell className="text-right">
                            <div className="flex justify-end gap-2">
                              <Button
                                size="icon"
                                variant="ghost"
                                className="h-8 w-8"
                                onClick={() => setEditClass(cls)}
                                data-ocid={`admin.class.edit.button.${i + 1}`}
                              >
                                <Pencil className="w-3.5 h-3.5" />
                              </Button>
                              <Button
                                size="icon"
                                variant="ghost"
                                className="h-8 w-8 text-destructive hover:text-destructive"
                                onClick={() => setDeleteId(cls.id)}
                                data-ocid={`admin.class.delete.button.${i + 1}`}
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              )}
            </TabsContent>

            <TabsContent value="students">
              <h2 className="font-display text-xl font-semibold mb-4">
                Registered Students
              </h2>
              {studentsLoading ? (
                <div
                  className="flex items-center gap-2 py-10 justify-center"
                  data-ocid="admin.students.loading_state"
                >
                  <Loader2 className="w-4 h-4 animate-spin text-primary" />
                  <span className="text-muted-foreground text-sm">
                    Loading...
                  </span>
                </div>
              ) : students.length === 0 ? (
                <div
                  className="text-center py-12"
                  data-ocid="admin.students.empty_state"
                >
                  <Users className="w-10 h-10 text-muted-foreground mx-auto mb-3" />
                  <p className="text-muted-foreground">
                    No students registered yet.
                  </p>
                </div>
              ) : (
                <div
                  className="rounded-lg border border-border overflow-hidden"
                  data-ocid="admin.students.table"
                >
                  <Table>
                    <TableHeader>
                      <TableRow className="border-border hover:bg-muted/30">
                        <TableHead>Name</TableHead>
                        <TableHead>Email</TableHead>
                        <TableHead className="hidden md:table-cell">
                          Instrument
                        </TableHead>
                        <TableHead className="hidden md:table-cell">
                          Level
                        </TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {students.map((s, i) => (
                        <TableRow
                          key={s.email || s.name}
                          className="border-border hover:bg-muted/20"
                          data-ocid={`admin.student.row.${i + 1}`}
                        >
                          <TableCell className="font-medium text-sm">
                            {s.name}
                          </TableCell>
                          <TableCell className="text-sm text-muted-foreground">
                            {s.email}
                          </TableCell>
                          <TableCell className="hidden md:table-cell text-sm text-muted-foreground">
                            {s.instrumentInterest}
                          </TableCell>
                          <TableCell className="hidden md:table-cell">
                            <Badge
                              variant="outline"
                              className="text-xs capitalize"
                            >
                              {s.skillLevel}
                            </Badge>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              )}
            </TabsContent>
          </Tabs>
        </motion.div>
      </div>

      {/* Delete confirmation dialog */}
      <Dialog open={!!deleteId} onOpenChange={(o) => !o && setDeleteId(null)}>
        <DialogContent data-ocid="admin.delete.dialog">
          <DialogHeader>
            <DialogTitle>Delete Class</DialogTitle>
          </DialogHeader>
          <p className="text-muted-foreground text-sm">
            Are you sure you want to delete this class? This action cannot be
            undone.
          </p>
          <DialogFooter className="gap-2">
            <Button
              variant="outline"
              onClick={() => setDeleteId(null)}
              data-ocid="admin.delete.cancel.button"
            >
              Cancel
            </Button>
            <Button
              variant="destructive"
              onClick={handleDelete}
              disabled={isDeleting}
              data-ocid="admin.delete.confirm.button"
            >
              {isDeleting ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Deleting...
                </>
              ) : (
                "Delete"
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </main>
  );
}
