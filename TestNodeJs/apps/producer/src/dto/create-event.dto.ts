import { ApiProperty } from "@nestjs/swagger";
import { IsObject, IsOptional, IsString } from "class-validator";

export class CreateEventDto {
  @ApiProperty({ example: "order.created" })
  @IsString()
  type!: string;

  @ApiProperty({ required: false, type: "object" })
  @IsOptional()
  @IsObject()
  payload?: Record<string, unknown>;

  @ApiProperty({ required: false, example: "123456" })
  @IsOptional()
  @IsString()
  chatId?: string;
}
