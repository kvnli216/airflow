/*!
 * Licensed to the Apache Software Foundation (ASF) under one
 * or more contributor license agreements.  See the NOTICE file
 * distributed with this work for additional information
 * regarding copyright ownership.  The ASF licenses this file
 * to you under the Apache License, Version 2.0 (the
 * "License"); you may not use this file except in compliance
 * with the License.  You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing,
 * software distributed under the License is distributed on an
 * "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY
 * KIND, either express or implied.  See the License for the
 * specific language governing permissions and limitations
 * under the License.
 */
import { Flex, Table as ChakraTable } from "@chakra-ui/react";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta: Meta = {
  title: "Components/Data/Table",
};

export default meta;

type Story = StoryObj;

const sizes = ["sm", "md", "lg"] as const;

export const Table: Story = {
  parameters: {
    docs: {
      description: {
        story:
          "Slot recipe `table`: the only change is the default size, `sm` (cell padding 2 instead of 3 for `md`). Use `Table` for simple static tables; this recipe says nothing about sorting or pagination.",
      },
    },
  },
  render: () => (
    <Flex direction="column" gap={4}>
      {[undefined, ...sizes].map((size) => (
        <ChakraTable.Root key={size ?? "default"} size={size}>
          <ChakraTable.Header>
            <ChakraTable.Row>
              <ChakraTable.ColumnHeader>{size ?? "default"}</ChakraTable.ColumnHeader>
              <ChakraTable.ColumnHeader>Value</ChakraTable.ColumnHeader>
            </ChakraTable.Row>
          </ChakraTable.Header>
          <ChakraTable.Body>
            <ChakraTable.Row>
              <ChakraTable.Cell>Row</ChakraTable.Cell>
              <ChakraTable.Cell>1</ChakraTable.Cell>
            </ChakraTable.Row>
          </ChakraTable.Body>
        </ChakraTable.Root>
      ))}
    </Flex>
  ),
};
