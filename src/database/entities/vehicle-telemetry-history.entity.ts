import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  Index,
  CreateDateColumn,
} from "typeorm";

@Entity("vehicle_telemetry_history")
@Index("idx_vehicle_history_lookup", ["vehicleId", "timestamp"])
export class VehicleTelemetryHistory {
  @PrimaryGeneratedColumn("increment", { type: "bigint" })
  id: number;

  @Column({ name: "vehicle_id", length: 50 })
  vehicleId: string;

  @Column({ type: "decimal", precision: 5, scale: 2 })
  soc: number;

  @Column({
    name: "kwh_delivered_dc",
    type: "decimal",
    precision: 10,
    scale: 2,
  })
  kwhDeliveredDc: number;

  @Column({ name: "battery_temp", type: "decimal", precision: 5, scale: 2 })
  batteryTemp: number;

  @Column({ type: "timestamptz" })
  timestamp: Date;

  @CreateDateColumn({ name: "created_at", type: "timestamptz" })
  createdAt: Date;
}
