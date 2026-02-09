import { Entity, Column, PrimaryColumn, UpdateDateColumn } from "typeorm";

@Entity("meter_current_state")
export class MeterCurrentState {
  @PrimaryColumn({ name: "meter_id", length: 50 })
  meterId: string;

  @Column({ name: "kwh_consumed_ac", type: "decimal", precision: 10, scale: 2 })
  kwhConsumedAc: number;

  @Column({ type: "decimal", precision: 6, scale: 2 })
  voltage: number;

  @Column({ name: "last_reading_at", type: "timestamptz" })
  lastReadingAt: Date;

  @UpdateDateColumn({ name: "updated_at", type: "timestamptz" })
  updatedAt: Date;
}
