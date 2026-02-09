import { IsArray, ValidateNested, ArrayMinSize } from "class-validator";
import { Type } from "class-transformer";
import { ApiProperty } from "@nestjs/swagger";
import { MeterTelemetryDto } from "./meter-telemetry.dto";
import { VehicleTelemetryDto } from "./vehicle-telemetry.dto";

export class TelemetryBatchDto {
  @ApiProperty({
    type: "array",
    items: {
      oneOf: [
        { $ref: "#/components/schemas/MeterTelemetryDto" },
        { $ref: "#/components/schemas/VehicleTelemetryDto" },
      ],
    },
  })
  @IsArray()
  @ArrayMinSize(1)
  @ValidateNested({ each: true })
  @Type(() => Object, {
    discriminator: {
      property: "type",
      subTypes: [
        { value: MeterTelemetryDto, name: "meter" },
        { value: VehicleTelemetryDto, name: "vehicle" },
      ],
    },
    keepDiscriminatorProperty: true,
  })
  telemetry: (MeterTelemetryDto | VehicleTelemetryDto)[];
}
