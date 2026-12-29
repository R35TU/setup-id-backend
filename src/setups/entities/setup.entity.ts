export class Setup {
  id: number;
  title: string;
  owner: string;
  category: string;
  estimatedBudget: number;
  isCompleted: boolean;
  machine: string;
  monitor: string;
  keyboard: string;
  mouse: string;
  desk: string;
  other?: string;
  description?: string;
  imageUrl?: string;
  createdAt: Date;
}
