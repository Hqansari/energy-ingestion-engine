import { Entity, Column, PrimaryColumn, UpdateDateColumn } from "typeorm";

@Entity("vehicle_current_state")
export class VehicleCurrentState {
  @PrimaryColumn({ name: "vehicle_id", length: 50 })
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

  @Column({ name: "last_reading_at", type: "timestamptz" })
  lastReadingAt: Date;

  @Column({ name: "is_charging", type: "boolean", default: false })
  isCharging: boolean;

  @UpdateDateColumn({ name: "updated_at", type: "timestamptz" })
  updatedAt: Date;
}
