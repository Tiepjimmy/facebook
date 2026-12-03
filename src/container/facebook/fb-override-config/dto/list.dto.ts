export class ListDto {
  id!: bigint;
  rowIndex!: number;
  clickValue!: number;
  pricePerClick: number | undefined;
  isActive!: boolean;
  createdAt!: Date;
  updatedAt!: Date;
}
