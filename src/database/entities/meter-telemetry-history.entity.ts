import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  Index,
  CreateDateColumn,
} from "typeorm";

@Entity("meter_telemetry_history")
@Index("idx_meter_history_lookup", ["meterId", "timestamp"])
export class MeterTelemetryHistory {
  @PrimaryGeneratedColumn("increment", { type: "bigint" })
  id: number;

  @Column({ name: "meter_id", length: 50 })
  meterId: string;

  @Column({ name: "kwh_consumed_ac", type: "decimal", precision: 10, scale: 2 })
  kwhConsumedAc: number;

  @Column({ type: "decimal", precision: 6, scale: 2 })
  voltage: number;

  @Column({ type: "timestamptz" })
  timestamp: Date;

  @CreateDateColumn({ name: "created_at", type: "timestamptz" })
  createdAt: Date;
}
