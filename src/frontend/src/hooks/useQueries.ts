import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { MusicClass, StudentProfile } from "../backend.d";
import { useActor } from "./useActor";

export function useGetAllClasses() {
  const { actor, isFetching } = useActor();
  return useQuery<MusicClass[]>({
    queryKey: ["allClasses"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllClasses();
    },
    enabled: !isFetching,
  });
}

export function useGetCallerUserProfile() {
  const { actor, isFetching: actorFetching } = useActor();
  const query = useQuery<StudentProfile | null>({
    queryKey: ["currentUserProfile"],
    queryFn: async () => {
      if (!actor) throw new Error("Actor not available");
      return actor.getCallerUserProfile();
    },
    enabled: !!actor && !actorFetching,
    retry: false,
  });
  return {
    ...query,
    isLoading: actorFetching || query.isLoading,
    isFetched: !!actor && query.isFetched,
  };
}

export function useGetCallerUserRole() {
  const { actor, isFetching } = useActor();
  return useQuery({
    queryKey: ["callerRole"],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getCallerUserRole();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useIsCallerAdmin() {
  const { actor, isFetching } = useActor();
  return useQuery({
    queryKey: ["isAdmin"],
    queryFn: async () => {
      if (!actor) return false;
      return actor.isCallerAdmin();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetStudentEnrollments() {
  const { actor, isFetching } = useActor();
  return useQuery<MusicClass[]>({
    queryKey: ["studentEnrollments"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getStudentEnrollments();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetAllStudents() {
  const { actor, isFetching } = useActor();
  return useQuery<StudentProfile[]>({
    queryKey: ["allStudents"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllStudents();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useSaveProfile() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (profile: StudentProfile) => {
      if (!actor) throw new Error("Not connected");
      return actor.saveCallerUserProfile(profile);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["currentUserProfile"] });
    },
  });
}

export function useEnrollInClass() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (classId: string) => {
      if (!actor) throw new Error("Not connected");
      return actor.enrollInClass(classId);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["studentEnrollments"] });
    },
  });
}

export function useUnenrollFromClass() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (classId: string) => {
      if (!actor) throw new Error("Not connected");
      return actor.unenrollFromClass(classId);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["studentEnrollments"] });
    },
  });
}

export function useCreateClass() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (classData: MusicClass) => {
      if (!actor) throw new Error("Not connected");
      return actor.createClass(classData);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["allClasses"] });
    },
  });
}

export function useUpdateClass() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (classData: MusicClass) => {
      if (!actor) throw new Error("Not connected");
      return actor.updateClass(classData);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["allClasses"] });
    },
  });
}

export function useDeleteClass() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (classId: string) => {
      if (!actor) throw new Error("Not connected");
      return actor.deleteClass(classId);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["allClasses"] });
    },
  });
}
