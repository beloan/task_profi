import { ApiProperty } from "@nestjs/swagger";
import { IsOptional, IsString } from "class-validator";

export class NotifyDto {
  @ApiProperty({ example: "Event order.created" })
  @IsString()
  text!: string;

  @ApiProperty({ required: false, example: "123456" })
  @IsOptional()
  @IsString()
  chatId?: string;
}
