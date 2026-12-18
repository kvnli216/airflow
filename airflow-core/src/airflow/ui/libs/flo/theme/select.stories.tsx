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
import { createListCollection, Flex, Select as ChakraSelect } from "@chakra-ui/react";
import type { Meta, StoryObj } from "@storybook/react-vite";

const meta: Meta = {
  title: "Components/Forms/Select",
};

export default meta;

type Story = StoryObj;

const sizes = ["sm", "md", "lg"] as const;

const collection = createListCollection({ items: ["One", "Two", "Three"] });

export const Select: Story = {
  parameters: {
    docs: {
      description: {
        story:
          "Slot recipe `select`: the only change is the default size, `sm`. Use `Select` to pick from a short fixed list.",
      },
    },
  },
  render: () => (
    <Flex direction="column" gap={3} width="240px">
      {[undefined, ...sizes].map((size) => (
        <ChakraSelect.Root collection={collection} key={size ?? "default"} size={size}>
          <ChakraSelect.HiddenSelect />
          <ChakraSelect.Control>
            <ChakraSelect.Trigger>
              <ChakraSelect.ValueText placeholder={size ?? "default"} />
            </ChakraSelect.Trigger>
          </ChakraSelect.Control>
        </ChakraSelect.Root>
      ))}
    </Flex>
  ),
};
