export type JobStatus = "starting" | "running" | "completed" | "failed" | "cancelled";

export interface Job {
  id: string;
  name: string;
  command: string;
  status: JobStatus;
  startedAt: number;
  finishedAt?: number;
  exitCode?: number;
  errorMessage?: string;
}

export interface RunCommand {
  kind: "run";
  name: string;
  command: string;
}

export interface ListCommand {
  kind: "list";
}

export interface HelpCommand {
  kind: "help";
}

export type AppCommand = RunCommand | ListCommand | HelpCommand;


